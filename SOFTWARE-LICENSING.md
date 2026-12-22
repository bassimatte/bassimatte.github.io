# Bassimat software licensing standard

Development and release guidance for new original Bassimat instruments (web, VST3 and Max for Live). This guide does **not** license the portfolio or any other project, and does not change existing terms.

## For every new original instrument

1. Copy the full [Bassimat Software License](https://github.com/bassimatte/mantice/blob/main/LICENSE) into the new repository's root `LICENSE`. Use the correct copyright year and copyright holder on genuinely new work; do not rewrite the permissions or relicense third-party work. For a collection with multiple licenses, scope each license to the covered device and files.
2. Add a README license section linking to that project's license and to any applicable `THIRD_PARTY_NOTICES.md` / asset credits. State that the instrument is free for personal and professional creative use, with source available under the Bassimat Software License. Do **not** label this license as open source or give it an existing SPDX identifier: the commercial restrictions distinguish it from OSI-approved licenses.
3. Use the same public-facing wording on web, download and About pages: **Free to use, including for professional creative work. Source available under the Bassimat Software License.** Link to the project's exact license. Creators may use their own original musical output commercially without mandatory Bassimat attribution; third-party material in output retains its own terms. Non-commercial distribution of covered code requires attribution, license preservation, and marking modifications; commercial redistribution or incorporation in a commercial software product/service requires written permission.
4. From the first commit, inventory dependencies, libraries, samples, fonts, presets, screenshots and other assets: origin/author, version or exact commit, license, any required attribution, rights to redistribute and any source/relinking obligations. Prefer clearly documented originals and commercially usable, compatible dependencies and assets. Do not assume a publicly accessible project or shared preset is free to relicense.
5. Before publication, review the **actual** package and build artifacts. Include the project's license and applicable third-party notices, credits, and required corresponding source or replacement/relinking material. Verify archive contents and the installed instrument. Record version, source commit, checksum, and evidence. Do not overwrite or relicense previous releases, or claim complete compliance while a dependency or asset remains unverified.

## Preserve existing grants and separate rights

Glorb and Anello retain MIT; Plateau retains its GPL-3.0-or-later terms, including the relevant source-distribution obligations. The portfolio's own original content follows [COPYRIGHT.md](COPYRIGHT.md). Other third-party, derivative, upstream or separately licensed projects retain their applicable terms. A project with GPL or other incompatible inherited obligations must be assessed before choosing a new license; do not impose the Bassimat restrictions on covered upstream code. Private repositories are not automatically licensed for public distribution.

## Package references

- VST3: [Mantice release instructions](https://github.com/bassimatte/mantice-vst3/blob/main/vst3/README.md#package-a-release) and [third-party review](https://github.com/bassimatte/mantice-vst3/blob/main/vst3/THIRD_PARTY_NOTICES.md).
- Max for Live: [Officina packaging checklist](https://github.com/bassimatte/officina-m4l/blob/main/docs/packaging.md).
- [Original instrument license template](https://github.com/bassimatte/mantice/blob/main/LICENSE).

This is a practical release checklist, not a legal opinion. Review unusual dependencies or third-party rights before distributing a new release.
