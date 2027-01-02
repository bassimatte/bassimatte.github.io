"""Rebuild the four GLORB exercises with Node, NumPy, SciPy and FFmpeg.

Run with a checkout of bassimatte/glorb at 28110dfce625f38a997666ef11ed367e462bc46b
as the first argument. GLORB's render_demos.ENGINE runs the released browser
worker unchanged. The edits below use only those stereo WAVs. No third-party
loops or samples. Original GLORB examples for Matteo Bassi's guide.
"""
import io
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from scipy.io import wavfile

RATE = 44100
OUTPUT = Path(__file__).resolve().parents[1] / 'public/audio/glorb'


def render(preset, seed, duration, energy, brightness, chaos, **options):
    from render_demos import ENGINE, ROOT
    settings = dict(preset=preset, seed=seed, duration=duration, energy=energy,
                    brightness=brightness, chaos=chaos, quality='high', playback='continuous')
    settings.update(options)
    raw = subprocess.check_output(['node', '-e', ENGINE, json.dumps(settings)],
                                  cwd=ROOT / 'docs/engine')
    rate, pcm = wavfile.read(io.BytesIO(raw))
    assert rate == RATE and pcm.dtype == np.int32 and pcm.shape[1] == 2
    return pcm / 2**31  # SciPy left-aligns 24-bit PCM in a signed 32-bit word.


def track(seconds):
    return np.zeros((round(seconds * RATE), 2))


def place(mix, seconds, take, gain_db=0):
    start = round(seconds * RATE)
    mix[start:start+len(take)] += take * 10**(gain_db / 20)


def fade(take, seconds):
    n = round(seconds * RATE)
    take[-n:] *= np.linspace(1, 0, n)[:, None]
    return take


def save(name, mix, peak_db):
    mix *= 10**(peak_db / 20) / np.max(np.abs(mix))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE),
                    '-ac', '2', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-b:a', '192k',
                    '-metadata', 'artist=Matteo Bassi', '-metadata', 'album=GLORB exercises',
                    str(OUTPUT / (name + '.mp3'))], input=mix.astype('<f4').tobytes(), check=True)


def steps(foley):
    # Pair each impact with a little shoe scuff from the same take.
    def step(impact, toe, scuff):
        hit = track(.24)
        place(hit, 0, impact)
        place(hit, .012, toe, -4)
        place(hit, .024, scuff, -16)
        return hit

    light = step(foley[183680:188000], foley[29880:31500], foley[:5000])
    firm = step(foley[194955:199500], foley[206701:210000], foley[323560:332000])
    last = step(foley[454345:458000], foley[508969:510500], foley[143540:149000])
    mix = track(4)
    for t in (.20, .76, 1.32):
        place(mix, t, light, -3)
    place(mix, 2.20, light, -3)
    place(mix, 2.76, firm)
    place(mix, 3.32, last, -4.5)
    save('procedural-foley', mix, -3.5)


def insects():
    near = render('insects', 8, 6, 12, 32, 14)
    far = render('insects', 74, 6, 12, 32, 14)
    mix = track(9)
    for t in (.1, 4.6):
        place(mix, t, near[:4*RATE])
    place(mix, 5.22, far[:round(3.75*RATE)], -9.5)
    save('insect-sound-generator', mix, -12)


def storm():
    rain = render('nature', 12, 12, 42, 37, 28, variant='rain')
    thunder = render('weather', 7, 16, 24, 40, 30)[460507:530000]
    flash = render('bell', 41, 4, 50, 59, 12)[65938:80000]
    mix = track(9)
    place(mix, 0, rain[:len(mix)], -11)
    for t, delay in [(1, .5), (5, 2)]:
        place(mix, t, flash, -10)
        place(mix, t + delay, thunder)
    mix[:8820] *= np.linspace(0, 1, 8820)[:, None]
    save('weather-sound-design', fade(mix, .38), -3)


def drums(foley):
    beat = RATE // 2  # 120 BPM
    bass = render('bass', 12, 5, 50, 45, 19)
    kick = fade(bass[96306:96306+beat].copy(), .05)
    hat = foley[171450:176000]
    snare = foley[:5000]
    bar = track(2)
    for t in (0, 1):
        place(bar, t, kick)
        place(bar, t, foley[29880:31500], -8)
        place(bar, t + .5, snare, -6)
        place(bar, t + .5, foley[206701:210000], -4)
        place(bar, t + .25, hat, -9)
        place(bar, t + .75, hat, -11)
    mix = np.tile(bar, (4, 1))
    glitch = render('glitch', 898, 8, 66, 47, 45, playback='groove',
                    groove_template='swing16', bpm=120)
    mix[11*beat:12*beat] = glitch[3*beat:4*beat] * 10**(-9.5/20)
    save('glitch-generator', mix, -5)


if __name__ == '__main__':
    sys.path.insert(0, str(Path(sys.argv[1]).resolve()))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    foley = render('foley', 22, 12, 35, 34, 25)
    steps(foley)
    insects()
    storm()
    drums(foley)
