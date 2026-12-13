# Secret Paws Santa: setup (about 15 minutes, one time)

## How it works
1. Open your dashboard (`/admin.html`) and sign in with Google.
2. **Create a Secret Santa:** set the name, budget, dates, rules and a message. You get an **invite link** to share on WhatsApp.
3. People open the invite link and fill in their details and pets. Entries appear live in your dashboard.
4. Close signups and tap **Draw**. Each person gets a private reveal link that you send with one tap (WhatsApp or email).
5. You can run several events, edit details, remove entries, reopen signups, redraw, or delete an event.

## 1. Set up Firebase (in the browser)
1. Go to https://console.firebase.google.com and open your project (or create one; Google Analytics isn't needed).
2. **Build → Firestore Database → Create database.** Choose *production mode* and a location such as `asia-south1` (Mumbai).
3. **Build → Authentication → Get started → Sign-in method → Google → Enable → Save.**
4. **Project settings (gear icon) → General → Your apps → Web (`</>`)**. Register an app (any nickname, no need to tick Hosting here) and copy the `firebaseConfig` values.

## 2. Edit two files
- `config.js`: paste your firebaseConfig values and set `ADMIN_EMAIL` to your Google email.
- `firestore.rules`: replace `you@gmail.com` with the same email.

## 3. Put it online (on your computer)
You need Node.js (https://nodejs.org, the LTS version). Then open a terminal in this folder and run:

```
npm install -g firebase-tools
firebase login
firebase use --add        (pick your project, alias: default)
firebase deploy
```

When it finishes, it prints your site address, such as `https://your-project.web.app`.
- Your dashboard: `https://your-project.web.app/admin.html` (bookmark it)
- Invite links are made in the dashboard. They look like `https://your-project.web.app/?e=AbC123…`

## 4. Test before sharing
1. In the dashboard, create a test event.
2. Open its invite link **in a private/incognito window** (so you're not signed in) and submit 3 entries with different names, one with 2 pets.
3. Back in the dashboard, check the entries, tap **Draw**, then open one reveal link in the private window.
4. Delete the test event, create the real one, and share its invite link.

If something says "permission denied", the email in `firestore.rules` probably doesn't match exactly. Fix it and run `firebase deploy` again.

## How the data is protected
- Anyone with an invite link can **add** an entry while that event's signups are open. Only you can **read**, edit or delete entries.
- Each reveal page uses a random 24-character link. It can be opened only with that exact link and can't be listed or guessed.
- The draw also closes signups. A redraw replaces the old links, so the old ones stop working.

The free Spark plan of Firebase easily covers a group of this size.
