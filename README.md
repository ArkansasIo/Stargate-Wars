# Stargate Wars — GitHub Pages Edition

This repository contains the original PHP/SQL game source and a separate static browser edition in `docs/`.

## GitHub Pages

The Pages edition is deployed from the `docs` directory by GitHub Actions. The workflow runs on pushes to `master` that change `docs/**` or the Pages workflow.

Published URL: https://arkansasio.github.io/Stargate-Wars/

## Browser edition

The static edition includes a responsive galactic command interface and a local turn-based strategy simulation:
- Economy, resource production, infrastructure upgrades
- Research, military recruitment and ship construction
- Galaxy exploration and system acquisition
- Stargate network interface
- Intelligence, alliance preview and simulated rankings
- Local browser save/load using localStorage
- Planetary colonies, population and loyalty management
- Faction directory and local diplomacy interface
- Mission control and completion tracking
- Expanded shipyard and fleet registry
- Recovered artifact inventory and galactic event log
- Modular expansion assets in `docs/js/` and `docs/css/`

This is a single-browser simulation. It does not provide shared multiplayer, server accounts, PHP execution or SQL persistence. The original PHP/SQL game requires a PHP-capable web host and database.

## Local testing

Open `docs/index.html` in a modern browser. No build step or external JavaScript dependency is required.
