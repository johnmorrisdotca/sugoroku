# Agents: sugoroku

- **Ports.** Only 8825 to 8849 (this repo's block): 8825 demo and dev server, 8826 browser tests, 8827 pictures, 8828 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
