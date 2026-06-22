# node-yarn-lock

Minimal **Express** server with a committed **`yarn.lock`**.

- `server.js` calls `app.listen(process.env.PORT || 3000)`.
- `start` script: `node server.js`.
- Lockfile: `yarn.lock` (Yarn Classic v1).

## Expected on deploy
**`yarn.lock` present → ✅ `yarn install --frozen-lockfile`, deterministic.** The
platform detects the Yarn lockfile and installs with a frozen lockfile, giving a
reproducible dependency tree. Happy-path; should deploy and serve. No DZNODE002.
