// Writes the browser config file from environment variables. The keys are visible
// in the browser, so restrict them to your domains in each provider's dashboard.
const fs = require("fs");
const path = require("path");

const names = ["TOMTOM_API_KEY", "WEATHER_API_KEY"];
const missing = names.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Missing environment variables: ${missing.join(", ")}. See .env.example.`);
  process.exit(1);
}

const config = Object.fromEntries(names.map((name) => [name, process.env[name]]));
fs.writeFileSync(
  path.join(__dirname, "config.js"),
  `window.APP_CONFIG = ${JSON.stringify(config)};\n`
);
