# How the guest and team pages are made

- The design lives in one file: the Claude artifact "Domia guest and owner apps". Save it as `app/index.html` (with its `img` and `fonts`).
- `build.mjs` turns it into `team/index.html` (everything, needs the team key) and `guest/index.html` (one stay, no owner or team code). `guest-start.txt` is the guest page's own start. Paths expect `app/`, `server/guest-start.txt` and `site/`.
- Homes, stays, reviews and photos are in the Google Sheet "Domia guest app data", never in this repository. Its script gives out a stay only for its private link, and holds back Wi-Fi until arrival day.
- After changing that script: Deploy, Manage deployments, edit, New version. The address in `config.js` then stays the same.
- The script sends the booking channel (`ch`, fees show only for direct bookings) and the street door code, and lets the team change only `ok` on a review.
- Whenever the design file changes, rebuild and publish both pages the same day, so the online app is never behind it.
- `demo.mjs` makes `guest/demo/index.html`, the preview for partners, from the finished `guest/index.html` and `demo-start.txt`: a made-up home and guest, nothing loaded or sent. Run `node guest/build/demo.mjs` from the repository root after every rebuild. Its stay is booked through a platform, so the guest fees stay hidden until the owner approves their wording.
