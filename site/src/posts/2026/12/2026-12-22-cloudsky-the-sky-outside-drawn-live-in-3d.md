---
title: "CloudSky: The Sky Outside, Drawn Live in 3D"
date: 2026-12-22 11:00:00
slug: "cloudsky-the-sky-outside-drawn-live-in-3d"
permalink: "/blog/2026/12/22/cloudsky-the-sky-outside-drawn-live-in-3d/"
author: "Andy"
categories: ["3D", "Weather", "Making"]
tags: ["CloudSky", "3D", "Weather", "Metal", "WebGL", "Met Office", "Radar", "EUMETSAT", "iOS", "Personal Weather Station"]
excerpt: "CloudSky is now live free on the Apple App Store for iPhone and on the web — rendering real-time 3D volumetric clouds, rain, solar and lunar astronomy, Met Office 1 km UK radar, EUMETSAT satellite imagery, and readings from your own weather station."
hero: "/assets/uploads/2026/12/cloudsky-hero.jpg"
---

<p>Over the years on Digital Urban, weather and the sky above our cities have been a recurring thread — from early London cloud time-lapse movies and environmental dashboards through to 3D-printed AllSky cameras and physical wind gauges. <strong>CloudSky</strong> is the latest step in that line: a real-time 3D volumetric weather app, now live free on the <a href="https://apps.apple.com/gb/app/id6849507234" target="_blank" rel="noopener">Apple App Store for iPhone</a> and <a href="https://digitalurban.org/cloud-sky/live/">live in your browser</a>.</p>

<p>Instead of reducing the sky to flat icons and percentage bars, CloudSky raymarches real 3D volumetric clouds, rain curtains, solar elevation, and lunar phases on the GPU in real time — driven by Met Office forecasts, live satellite imagery, UK rain radar, and even your own garden weather station.</p>

<figure class="wp-block-video">
  <video controls playsinline preload="metadata" poster="https://digitalurban.org/cloud-sky/media/cloudsky-showcase-poster.jpg" style="width:100%;border-radius:12px;display:block;">
    <source src="https://digitalurban.org/cloud-sky/media/cloudsky-showcase.mp4?v=5" type="video/mp4">
  </video>
  <figcaption>CloudSky in one minute — 3D clouds, UK rain radar, widgets, and weather station readings. Turn the sound on for “We Make Our Way” by digitalurban.</figcaption>
</figure>

<h2>Built to Feel Like Looking Up</h2>

<p>At the core of CloudSky is a procedural volumetric cloud renderer ported and extended from Lovis Odin's MIT-licensed <a href="https://github.com/lovisdotio/cloud-lab" target="_blank" rel="noopener">Cloud Lab</a>, running natively on <strong>Apple Silicon Metal</strong> on iOS and <strong>WebGL 2</strong> in the browser.</p>

<ul>
<li><strong>Eight procedural cloud families:</strong> cumulus, cumulonimbus, cirrus, lenticular, mammatus, stratocumulus, supercell, and sea of clouds — mapped dynamically from high and low cloud layers, wind shear, and humidity.</li>
<li><strong>GPU volumetric rain and glass splashes:</strong> rain curtains and tapered streaks emerge directly from overhead cloud bases inside the shader, with raindrops splashing off the frosted-glass interface cards below.</li>
<li><strong>True solar and lunar astronomy:</strong> places the sun at its real altitude and azimuth and shades a spherical 3D Moon with the exact lunar phase terminator and earthshine.</li>
<li><strong>Gyro “Look Up”, Play Today, and procedural audio:</strong> tilt your iPhone with CoreMotion gyro to scan the dome above you, tap <em>Play Today</em> for a 24-hour sky time-lapse from dawn to moonlit night, listen to synthesised <code>AVAudioEngine</code> rain and wind ambience paired with CoreHaptics raindrop taps, and share sky postcards.</li>
</ul>

<figure>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
    <img src="/assets/uploads/2026/12/cloudsky-iphone-golden.jpg" alt="CloudSky on iPhone showing afternoon cumulus over Zurich" style="border-radius:12px;" />
    <img src="/assets/uploads/2026/12/cloudsky-iphone-night.jpg" alt="CloudSky on iPhone showing a moonlit towering cumulus cloud over London" style="border-radius:12px;" />
    <img src="/assets/uploads/2026/12/cloudsky-iphone-cirrus.jpg" alt="CloudSky on iPhone showing delicate high cirrus at dusk over Zurich" style="border-radius:12px;" />
  </div>
  <figcaption>CloudSky on iPhone: afternoon cumulus over Zurich, moonlit towering cumulus over London, and delicate high cirrus at dusk.</figcaption>
</figure>

<figure class="wp-block-image size-large">
  <img src="/assets/uploads/2026/12/cloudsky-web-night-rain.png" alt="CloudSky WebGL 2 ground view looking up into rainy night clouds over London" style="border-radius:12px;" />
  <figcaption>CloudSky on the web: WebGL 2 ground-level canopy and rain curtains over London.</figcaption>
</figure>

<h2>Met Office 1 km Radar &amp; Live EUMETSAT Satellite</h2>

<p>For day-to-day usefulness in the UK, radar matters. CloudSky pairs its live 3D sky with a high-resolution rainfall radar and satellite view built over muted light and dark <strong>Apple MapKit</strong> vector basemaps:</p>

<ul>
<li><strong>Met Office UK Radar:</strong> the whole UK at <strong>1 km</strong> surface rain-rate resolution from the Met Office open data archive, recoloured and reprojected.</li>
<li><strong>On-device 90-minute nowcasting:</strong> 60 fps optical-flow motion and short-range rain prediction running directly on your device, with live rain arrival and easing readouts right at the top of the screen.</li>
<li><strong>Live EUMETSAT Meteosat IR cloud overlay:</strong> MTG 10.5 µm HRFI infrared satellite imagery layered directly onto the radar so you can see both the cloud deck and the rain cores beneath it.</li>
</ul>

<figure class="wp-block-image size-large">
  <img src="/assets/uploads/2026/12/cloudsky-radar.jpg" alt="CloudSky radar on iPhone showing Met Office 1 km rain across southern England and Wales with live EUMETSAT Meteosat IR cloud overlay" style="max-width:380px;margin:0 auto;border-radius:14px;" />
  <figcaption>CloudSky radar on iPhone: Met Office 1 km rain across southern England and Wales layered with live EUMETSAT Meteosat infrared cloud imagery.</figcaption>
</figure>

<p>On the web version, UK radar also uses the Met Office 1 km composite over OpenStreetMap, with RainViewer covering everywhere else and stepping in if Met Office data is unavailable.</p>

<h2>Your Own Weather Station, in the Sky It Measures</h2>

<p>If you run a personal weather station on <strong>Weather Underground</strong>, you can add its station ID and your free API key in Settings. CloudSky then brings your own sensor readings straight into the sky it measures, marked with a <strong>PWS</strong> badge so you always know whose data you are looking at.</p>

<figure class="wp-block-image size-large">
  <img src="/assets/uploads/2026/12/cloudsky-weather-station.jpg" alt="Two iPhone screens showing CloudSky with a PWS badge and Your Weather Data tiles for temperature, wind, pressure, rain, humidity, and sunlight above a daily wind chart" style="border-radius:12px;" />
  <figcaption>Your Weather Data: live personal weather station readings alongside the Met Office forecast, with daily charts and peak gust tracking.</figcaption>
</figure>

<ul>
<li><strong>Live readings:</strong> temperature, wind, pressure, rain, humidity, sunlight, and UV — updated about once a minute while the app is open, with tap-to-chart views for the day so far.</li>
<li><strong>Peaks, trends, and comparison:</strong> today's strongest gust and when it hit, daily high and low, three-hour pressure trend, and how your own thermometer compares against the Met Office.</li>
<li><strong>Always, or only at home:</strong> show your station wherever you look, or only when the location on screen is within 5 km of it. Your API key stays in your iPhone's Keychain and goes only to Weather Underground.</li>
</ul>

<h2>Forecast Honesty, Climate Normals &amp; Widgets</h2>

<p>Beyond the live sky and radar, CloudSky adds context that most weather apps leave out:</p>

<ul>
<li><strong>Met Office UKV 2 km &amp; model confidence:</strong> high-resolution UKV 2 km forecasts for the UK &amp; Ireland (and UKMO Global further afield) cross-checked against <strong>ECMWF IFS</strong> so you can see when the models agree.</li>
<li><strong>10-year ERA5 climate normals:</strong> compares today's temperature and month-to-date rainfall against the 10-year historical average.</li>
<li><strong>Local Met Office weather warnings:</strong> UK Red, Amber, and Yellow warnings matched automatically to your county or council area.</li>
<li><strong>Home &amp; Lock Screen Widgets + Dynamic Island:</strong> temperature, wind, pressure, humidity, rain chance, and a Met Office radar widget on your Home Screen; three wide Lock Screen widgets; and <em>Live Sky</em> in your Dynamic Island with a live countdown when rain is due.</li>
</ul>

<h2>Download &amp; Try CloudSky</h2>

<ul>
<li><strong>Apple App Store (Free for iPhone):</strong> <a href="https://apps.apple.com/gb/app/id6849507234" target="_blank" rel="noopener">Download CloudSky</a></li>
<li><strong>Live Web Version (WebGL 2):</strong> <a href="https://digitalurban.org/cloud-sky/live/">Launch Live Web Sky</a></li>
<li><strong>App Page &amp; Film:</strong> <a href="https://digitalurban.org/cloud-sky/">digitalurban.org/cloud-sky</a></li>
<li><strong>More Digital Urban Apps:</strong> <a href="/apps/">Browse the Digital Urban Apps collection</a></li>
</ul>

<h2>Open Data &amp; Licences</h2>

<p>Part of the Digital Urban collection of spatial, environmental, and creative technology experiments alongside <a href="/blog/2026/12/16/city-clock-3d-a-living-town-where-the-people-tell-the-time/">City Clock 3D</a> and <a href="/blog/2026/12/16/advances-in-3d-models-from-2d-canvas-to-living-3d-worlds/">Aqua Clock</a>.</p>

<ul>
<li><strong>Cloud Lab Volumetric Engine (MIT License):</strong> Real-time procedural volumetric cloud rendering and atmospheric scattering ported to Metal and extended with GPU precipitation from <a href="https://github.com/lovisdotio/cloud-lab" target="_blank" rel="noopener">Cloud Lab</a>. Copyright © 2026 Lovis Odin, MIT License.</li>
<li><strong>Met Office UKV 2 km &amp; Open-Meteo:</strong> Forecasts use Met Office UKV 2 km and UKMO Global models alongside ECMWF IFS and 10-year ERA5 historical normals via <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>. Contains Met Office data © British Crown copyright 2026 (CC BY-SA 4.0).</li>
<li><strong>EUMETSAT Meteosat IR Satellite:</strong> Live infrared cloud satellite overlay sourced from EUMETSAT EUMETView WMS (MTG 10.5 µm HRFI). Contains modified EUMETSAT Meteosat data 2026.</li>
<li><strong>Rainfall Radar &amp; Maps:</strong> UK radar is the Met Office 1 km rain-rate composite (British Crown copyright, Met Office, CC BY-SA 4.0; recoloured and reprojected). On the Web, RainViewer covers everywhere else and steps in if Met Office data is unavailable. Maps via Apple MapKit (iOS) and OpenStreetMap (Web).</li>
<li><strong>Weather Underground:</strong> Optional personal weather station readings on iOS via Weather Underground, part of The Weather Company.</li>
</ul>
