# The big 2026 quiz

Three teams of up to 4, everyone on their own phone, questions on the TV. No accounts, no database.
**questions.js has every answer in it, so don't open it if you want to play.**

## Run it online (Render, free plan)
1. Make a free GitHub account, create a new repository, choose "uploading an existing file" and drag in everything from this folder (keep the `public` folder as a folder).
2. At render.com, sign in with GitHub, choose New > Web Service and pick the repository.
3. Settings: Runtime **Node**, Build command `true`, Start command `node server.js`, Instance type **Free**.
4. When it's live, open `https://your-address.onrender.com/tv` on the computer connected to the TV.

Free sites go to sleep when unused and take about a minute to wake. Open the TV page before guests arrive and leave it open; it keeps the site awake.

## Run it from a laptop (backup)
1. Install Node.js from nodejs.org (version 20 or newer).
2. Open a terminal in this folder and run `node server.js`.
3. Open http://localhost:3000/tv on the laptop. Phones must be on the same Wi-Fi. If asked, allow Node through the firewall.

## On the night
- The first person to join is the host. Click a name on the TV's joining screen to make someone else host.
- The host's phone has Start, Next, End early and Skip round. Host settings can switch rounds off.
- The TV's Space bar or button also moves the game on. F is full screen, M mutes.
- If a phone drops out, reopen the link. It rejoins with the same team. On a different phone, type the same name.
- On 31 December the TV counts down to midnight and shows Happy New Year by itself. Try it with /tv?midnight=20
- Restarting the server ends the game in progress.
- "Play again" uses fresh questions. The TV's browser remembers which ones you've had.

## Add pictures to Snap!
The list of file names is in `public/pics/put-your-own-pictures-here.txt`. Upload the images into `public/pics`. Each set of six switches on by itself when it's complete, and up to half of the round will use them. To add a whole new set, copy one in `photoSets` in `questions.js`.

## Credits
Flags: flag-icons (MIT). Drawings: Fluent Emoji by Microsoft (MIT). Maps: Natural Earth via world-atlas (ISC). QR code: qrcode-generator (MIT). Fonts: Dela Gothic One and Figtree (OFL).

## Change the questions
Edit `questions.js`: copy a line, change the words, keep the commas and quotes. Restart to load it.
