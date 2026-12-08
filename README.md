<div align="center">

# Sentinela IoT & Mining

**Real-time data treatment for an ESP32 sensor stream: smoothing and anomaly detection in the browser.**

The data-mining layer of [SENTINELA](https://github.com/WilliamSousaTech/SENTINELA). It listens to the live readings the ESP32 writes to Firebase and, for every new sample, applies a moving-average filter and flags outliers with Z-score or IQR, with the parameters adjustable on screen.

[![CI](https://github.com/WilliamSousaTech/Minera-o-Sentinela/actions/workflows/ci.yml/badge.svg)](https://github.com/WilliamSousaTech/Minera-o-Sentinela/actions/workflows/ci.yml)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-Realtime%20DB-FFCA28?logo=firebase&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chartdotjs&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<img src="docs/painel.webp" alt="Dashboard in simulation mode: algorithm parameters, raw vs filtered temperature and humidity charts, an outlier marked in red and the data table" width="760">

<sub>Screenshot in simulation mode, with an injected outlier.</sub>

</div>

## What it does

| Technique | Formula | Used for |
|---|---|---|
| **Simple moving average** | y[n] = (x[n] + … + x[n−N+1]) / N | Smoothing DHT11 noise; window *N* set by a slider |
| **Z-score** | z = (x − µ) / σ over the previous samples | Flagging readings more than *k* standard deviations away (default 2.5 σ) |
| **IQR (Tukey's fences)** | outside [Q1 − 1.5·IQR, Q3 + 1.5·IQR] | A robust alternative when one big outlier inflates σ (masking effect) |

- The new reading is compared with the **previous** samples only, so a spike cannot hide itself by entering its own mean.
- Quartiles use linear interpolation, the same default as NumPy (`numpy.quantile`).
- A **simulation mode** generates realistic readings, and a **critical-situation** button injects spikes to show detection live without hardware.
- Every anomaly goes to a log with its score; the table keeps raw and filtered values side by side.

The algorithms live in [`estatistica.js`](estatistica.js) as pure functions, used by the page and covered by tests:

```bash
npm test
```

## Run it

Open `index.html` through any static server (`python -m http.server`) and turn on **Modo Simulação**, or flash the [SENTINELA firmware](https://github.com/WilliamSousaTech/SENTINELA) to stream real readings. The page listens only to the `/sensores` node, not the whole database.

## Author

**William Sousa** · data-mining coursework built on my own IoT project · MIT License
