const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OTCHARTS_API_KEY;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, apiKeyConfigured: Boolean(API_KEY) });
});

app.get("/api/candles", async (req, res) => {
  if (!API_KEY) return res.status(503).json({ error: "Server API key is not configured. Set OTCHARTS_API_KEY in the host environment." });
  const venue = String(req.query.venue || "otc");
  const symbol = String(req.query.symbol || "");
  const tf = Number(req.query.tf || 5);
  const limit = Math.min(500, Math.max(30, Number(req.query.limit || 120)));
  const allowedVenues = ["otc", "po_live"];
  if (!allowedVenues.includes(venue)) return res.status(400).json({ error: "Unsupported market." });
  if (!/^[A-Za-z0-9_#-]{3,40}$/.test(symbol)) return res.status(400).json({ error: "Invalid symbol." });
  if (![5, 15, 30, 60].includes(tf)) return res.status(400).json({ error: "Timeframe must be 5, 15, 30 or 60 seconds." });
  try {
    const url = new URL("https://otcharts.com/v1/candles");
    url.searchParams.set("venue", venue);
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("tf", String(tf));
    url.searchParams.set("limit", String(limit));
    const upstream = await fetch(url, {
      headers: { Authorization: `Bearer ${API_KEY}`, Accept: "application/json" },
      signal: AbortSignal.timeout(15000)
    });
    const body = await upstream.text();
    res.status(upstream.status).type("application/json").send(body);
  } catch (err) {
    res.status(502).json({ error: "Could not reach OTCharts: " + err.message });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`POCKET AI PRO listening on ${PORT}`));
