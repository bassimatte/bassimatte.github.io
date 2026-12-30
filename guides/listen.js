// Short ear-training studies. Independent Web Audio synthesis, no plug-in code or samples.
const button = document.querySelector('[data-study]');
if (button) {
  let context, timer;
  const stop = () => {
    clearTimeout(timer);
    if (context) context.close();
    context = null;
    button.textContent = 'Play study';
  };
  window.addEventListener('pagehide', stop);
  button.onclick = async () => {
    if (context) return stop();
    try {
      const c = context = new AudioContext();
      await c.resume();
      if (c !== context) return;
      button.textContent = 'Stop study';
      const bus = c.createGain(), start = c.currentTime + 0.06;
      bus.gain.value = 0.24;
      bus.connect(c.destination);
      function note(t, hz, duration, level, attack=0.009, end=hz, pan=0) {
        const osc=c.createOscillator(), amp=c.createGain(), stereo=c.createStereoPanner();
        const at=start+t;
        stereo.pan.value=pan;
        osc.frequency.setValueAtTime(hz,at);
        osc.frequency.exponentialRampToValueAtTime(end,at+duration);
        amp.gain.setValueAtTime(0,at);
        amp.gain.linearRampToValueAtTime(level,at+attack);
        amp.gain.exponentialRampToValueAtTime(0.00005,at+duration);
        osc.connect(amp).connect(stereo).connect(bus);
        osc.start(at);
        osc.stop(at+duration);
      }
      const id=button.dataset.study;
      if (id==='anello') {
        for(let i=-5;i<5;i++){
          const osc=c.createOscillator(), amp=c.createGain();
          const f=220*2**i;
          osc.frequency.setValueAtTime(f,start);
          osc.frequency.exponentialRampToValueAtTime(4*f,start+8);
          amp.gain.setValueCurveAtTime(Float32Array.from({length:161},(_,j)=>
            0.32*Math.exp(-0.45*(i+j/80)**2)*Math.min(1,j/6,(160-j)/8)),start,8);
          osc.connect(amp).connect(bus);
          osc.start(start); osc.stop(start+8);
        }
      } else if (id==='mantice-vst3') {
        [110,164.81,220,220.38,330].forEach((hz,i)=>note(i*.36,hz,8-i*.36,.32,2+i*.45));
      } else if (id==='dirama-vst3') {
        for (const t of [0,3.3]) {
          note(t,392,.9,.72);
          note(t,1042,.22,.38);
          if(t) for(let j=0;j<42;j++)
            note(t+j*.065,392*(1+.012*Math.sin(j)),.68,.105,.15,395,Math.sin(j*.7));
        }
      } else if (id.startsWith('plateau')) {
        for(const t of [0,2.4]) {
          note(t,330,.3,.85); note(t,660,.18,.42);
          if(t) for(let j=0;j<95;j++){
            const f=330*(1+j%4)+7*Math.cos(j);
            note(t+.042+j*.026,f,1.9,.07*Math.exp(-j/48),.045,f,Math.sin(j));
          }
        }
      } else if (id.startsWith('emberfield')) {
        for(let j=0;j<6;j++){
          note(j*.57,220,.76,.66*.76**j);
          note(j*.36,880,.4,.35*.69**j,.01,880,(j%2?1:-1)*.52);
        }
      } else {
        const grid=id==='genesi';
        const times=grid?[0,1,3,4,5,7,8,9,11,12,13,15]:[0,1.4,2,4.6,5.1,7,9.5,10,12.7,14];
        times.forEach((v,i)=>note(.36*v,[262,311,392,466,523,392,349][i%7],.88,.5));
      }
      timer=setTimeout(stop, id==='emberfield-live'||id==='emberfield-vst3'?3800:id.startsWith('plateau')||id==='anello'||id==='mantice-vst3'?8300:6900);
    } catch {
      stop();
      button.nextElementSibling.textContent='Audio unavailable. Try a browser with Web Audio enabled.';
    }
  };
}
