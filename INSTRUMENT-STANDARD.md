# Publishing a bassimat instrument

This is the release standard for browser instruments, plug-ins, Live devices and companion apps. Use one canonical product URL per format. Keep the playing surface, control layout, audio engine, presets and session data unchanged for documentation work.

## Before announcing a release

1. Confirm the public name, author, format, supported platforms, installation, current delivery channel, version and license from the actual shipping package. Keep private source paths, unpublished plans and private recordings out of public pages.
2. Add a record to scripts/instruments.json in bassimatte.github.io. Give the product a working entry page, a link from the catalog, a first sound or first task that can be tried in two minutes after installation, a preset or concrete starting setup, a technical explanation and a troubleshooting path. Keep guides independent of the instrument UI.
3. Answer at least ten useful questions with short, verifiable answers. Include compatibility, routing, saving, licensing and output rights. Prefer an existing dedicated FAQ if it covers these. Write at least two distinct musical workflows with a clear starting sound, ordered actions and a listening test. For a utility use observable checks. Avoid near-duplicate search pages.
4. Prefer original, rights-cleared examples rendered by the released instrument. For effects include level-matched dry and wet examples. For MIDI devices name the sound source. Record version, patch, source, permission and credit. Label an illustration as such and track missing renders. Never pass off a simulation as instrument output. Use native controls, no autoplay, a text alternative and a link to the original recording when available.
5. Link relevant sibling instruments, the guide and the official license. Link the product from authorized sound descriptions when publishing new recordings. Never assume a software license covers third-party inputs or sample redistribution.
6. Generate static HTML using python3 scripts/build_guides.py. Maintain unique titles, descriptions, canonical URLs, visible information consistent with JSON-LD, social previews, context links and a plain-text guide index. Keep actual translations linked and mark English-only links clearly. Include canonical URLs in matching sitemap.xml and sitemap.txt files. Keep project sitemaps within their own subdirectories.
7. Run python3 scripts/build_guides.py --check and python3 scripts/check_discovery.py. Review narrow and wide layouts, tab order, links, playback, download and host instructions. Include the guide link in the release README. Check that the release diff contains no accidental instrument changes.
8. Verify the deployed revision, live HTTP 200 responses and canonical markup. Run python3 scripts/check_discovery.py --live after Pages publishes. Check Search Console and Bing. Request indexing for new live pages when authorized. Distinguish acceptance from indexing. Review search queries, AI referrals and download events after release. Fix stale guides alongside changes to presets, features or platform support.

## AlternativeTo and itch.io

For every new public instrument and every update, check both channels. Search by product name, author and official URL first. Maintain existing listings and use the canonical product page for the relevant format. Record the date, release version, listing URL, review status or reason for skipping each channel in the release notes. Keep the website and instrument UI unchanged by distribution packaging.

- [AlternativeTo](https://alternativeto.net/faq/): Submit eligible software through the free application review path from a verified account. Use a neutral description, correct license and price, supported platforms, relevant tags and current screenshots. Put links in dedicated fields. Suggest comparisons only where the same user task is supported. Disclose authorship and avoid self-reviews.
- [itch.io](https://itch.io/docs/creators/quality-guidelines): Curate each eligible Tool individually in Browser Instruments, VST3 or Max for Live. Include a cover, actual screenshots, a listening example when cleared, first steps, requirements, license, accurate AI disclosures and the official page. Preserve existing pricing and donation arrangements. Skip link-only projects. Never redistribute private builds, restricted assets or QA packages.
- For [browser builds](https://itch.io/docs/creators/html5), package the playable release with index.html at the archive root and relative assets. Test the embedded preview, audio start/stop, sizing, presets and export where applicable. For downloads, verify redistribution rights, archive contents, installation and host compatibility.
- After publication, verify the public listing, links and playable build or download. Track review, publication, search visibility and referral traffic separately. Update listings alongside changes to availability, compatibility or licensing.

## Adding a repository

Copy the release rule in AGENTS.md to the project's root without replacing existing instructions. For an unreleased instrument, keep this internal until publication. Update the shared catalog first so the same checks apply across projects.
