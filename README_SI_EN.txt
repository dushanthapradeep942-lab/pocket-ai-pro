# POCKET AI PRO — Web project

## What is included
- Mobile-first signal dashboard matching the compact bot-style layout.
- OTC and Pocket Option live-market selectors.
- 5s, 15s, 30s and 1m timeframe choices.
- GET SIGNAL button, indicator calculations (EMA, RSI, Kalman-style smoothing, lag-1 correlation and a simple wavelet-like trend), history and manual win/loss tracker.
- A small Node/Express backend. The OTCharts key stays on the server, not in browser JavaScript.

## Important limits
- This is an experimental indicator dashboard, not a trained AI model and not a guaranteed predictor.
- The indicator score is not a probability or verified win rate.
- OTCharts is an independent third-party read-only market-data provider, not Pocket Option. It cannot place trades.
- The provider's API plan must allow the selected venue, instrument and timeframe. Free access has request/instrument limits and no live stream. This project requests candle history only when the user taps GET SIGNAL; it does not poll repeatedly.
- A static HTML page alone cannot safely hide an API key. Keep the key in the hosting provider's environment variables.

## Run locally
1. Install Node.js 18 or newer.
2. In this folder run `npm install`.
3. Set environment variable `OTCHARTS_API_KEY` to your OTCharts key.
   - macOS/Linux: `export OTCHARTS_API_KEY='otc_live_...'`
   - Windows PowerShell: `$env:OTCHARTS_API_KEY='otc_live_...'`
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Deploy online
Deploy this folder as a Node web service on a host that supports Node.js (for example Render or Railway):
- Build command: `npm install`
- Start command: `npm start`
- Add environment variable: `OTCHARTS_API_KEY` = your OTCharts key
- Do not commit `.env`, API keys, or credentials to GitHub.

The generated project does not include an API key. Create one yourself from the OTCharts account page and keep it private. Never enter your Pocket Option password or SSID.

## Data API used
`GET https://otcharts.com/v1/candles?venue=otc&symbol=EURUSD_otc&tf=5&limit=120`
Header: `Authorization: Bearer <OTCHARTS_API_KEY>`

For Pocket Option live Forex, venue is `po_live`; check OTCharts `/v1/symbols?venue=po_live` for exact supported symbols. The UI includes a small default list; provider catalogue can change.
