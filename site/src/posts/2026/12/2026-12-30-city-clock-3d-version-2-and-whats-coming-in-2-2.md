---
title: "City Clock 3D: Version 2, and What's Coming in 2.2"
date: 2026-12-30 13:00:00
slug: "city-clock-3d-version-2-and-whats-coming-in-2-2"
permalink: "/blog/2026/12/30/city-clock-3d-version-2-and-whats-coming-in-2-2/"
author: "Andy"
categories: ["3D", "Cities", "Making"]
tags: ["City Clock", "3D", "Three.js", "WebGL", "Weather", "Tides", "Real-Time Data", "Digital Twins", "Agent-Based Models", "Simulation", "AI", "clock", "cities", "iOS"]
excerpt: "How an invented town keeps real time. The algorithms behind City Clock 3D Version 2, from the crowd that spells the hour to a murmuration of 2,800 starlings with no memory, and a first look at the viaduct, colliery and port coming in 2.2."
hero: "/assets/uploads/2026/12/city-clock-v2-hero.jpg"
---

<p><strong>City Clock 3D</strong> is a town where the people tell the time. Every minute, 140 residents walk out into the square and stand in the shape of the hour, then go back to their day. <strong>Version 2</strong> is now live on the <a href="https://apps.apple.com/gb/app/id6846771477" target="_blank" rel="noopener">App Store for iPhone and iPad</a>, free, with the Mac version to follow. It gives the town a coast, a countryside, and the real weather, tide and stars from wherever you are.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-hero.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-hero.jpg" alt="Market Square in City Clock 3D with the residents spelling out 10:10, and the bay and lighthouse beyond the rooftops" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>City Clock 3D, Version 2. Ten past ten in Market Square, with the bay beyond the rooftops.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-front-starlings.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-starlings.jpg" alt="A flock of starlings over the sea at sunset, above a pier with a carousel" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Starlings over the pier on a November afternoon.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-front-viaduct.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-viaduct.jpg" alt="A blue steam train crossing a red brick viaduct above a wooded valley and a stream" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The Withy Vale viaduct, coming in 2.2.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-front-bridge.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-bridge.jpg" alt="A narrowboat passing between the raised leaves of a green lifting bridge, with a car waiting at a red and white barrier" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Traffic waits while Rosie goes through at Coopers Lane, coming in 2.2.</figcaption></figure>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-front-rain.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-rain.jpg" alt="Market Square on a wet night, with the crowd holding lanterns to spell the time and lit fountains between them" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-front-snow.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-snow.jpg" alt="Snow in Market Square, with people in hats and coats, a kiosk and a pub with its lights on" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-front-pier.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-pier.jpg" alt="The pier at dusk with its lamps reflected in the sea and a row of coloured beach huts" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-front-port.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-front-port.jpg" alt="A cargo ship being swung by a tug in the port at sunset, beside a crane on the quay" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>Rain, with the hour spelled out in lanterns. Snow in the square. The pier at dusk. A cargo ship and her tug at Eastgate, coming in 2.2.</figcaption>
</figure>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5em 0;">
  <iframe src="https://www.youtube.com/embed/GU29hBJqxLc?rel=0" title="City Clock 3D 2.0: A Living City Driven by Real World Data" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<p>This post is a tour in pictures and an account of the methods. It asks a simple question of each thing that moves: is it simulated, is it calculated, or is it observed? The answer differs for the crowd, the starlings, the chimney smoke and the tide, and we think the differences matter for how we talk about digital cities. A first look at 2.2, now in testing, follows.</p>

<h2>The Same Corner, Three Times</h2>

<p>Every version of the city is kept, so it is possible to go back, put the camera in the same place at the same minute, and take the picture again. It is 18:24 on 12 June in all three.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-corner-first.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-corner-first.jpg" alt="The first 3D version, with plain box buildings and simple peg people on plain paving" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>11 December. The first 3D version: plain boxes, painted windows and people like chess pieces.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-corner-v1.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-corner-v1.jpg" alt="Version 1 of the square with town houses, bunting and very dark shade" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>15 December. Version 1. The streets have character, but the shade is close to black.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-corner-now.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-corner-now.jpg" alt="The square today, with detailed houses, stone fountains, and people with arms, legs, hats and coats" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>30 December. The current build. Tiled roofs, glazed shops, stone fountains, and people with arms, legs, hats and somewhere to be.</figcaption></figure>

<p>Pull back and the bigger change shows. The first town floated in nothing.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-town.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-town.jpg" alt="Six views of the whole town from the same place, growing from a bare slab to a town with fields, a coast and hot air balloons" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The whole town from one spot. It starts as a slab, then finds its streets, its fields, its coast, its station and a few balloons.</figcaption></figure>

<h2>Three Ways to Make a Town Move</h2>

<p>It is tempting to call everything in a scene like this a simulation. In practice the town rests on three different kinds of model, and each was chosen for a reason.</p>

<div style="overflow-x:auto;margin-bottom:28px;">
<table style="border-collapse:collapse;width:100%;min-width:620px;font-size:16px;line-height:1.45;text-align:left;">
<thead><tr style="border-bottom:1px solid #14110f;"><th style="padding:10px 16px 10px 0;">Kind of model</th><th style="padding:10px 16px 10px 0;">What it needs</th><th style="padding:10px 0;">What it drives</th></tr></thead>
<tbody>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Agents</strong></td><td style="padding:10px 16px 10px 0;">Memory of the last moment, and awareness of neighbours</td><td style="padding:10px 0;">The crowd, traffic, trains, gulls, the ferry and the fishing boats</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Closed-form functions</strong></td><td style="padding:10px 16px 10px 0;">Only the time, and a fixed seed for each particle</td><td style="padding:10px 0;">The murmuration, stack smoke, the sea surface, the cargo ships, and the sun, moon and stars</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Observation and forecast</strong></td><td style="padding:10px 16px 10px 0;">A live feed for a real place</td><td style="padding:10px 0;">Weather, wind, tide, waves and the aurora</td></tr>
</tbody>
</table>
</div>

<p>The agents carry history, so what they do next depends on what has just happened to them. The functions carry none: ask where a starling is at 16:12 and the answer can be computed directly, without having lived through 16:11. The observations tie both to a real place.</p>

<h2>The Crowd Is the Display</h2>

<p>The clock is a seven-segment display with people for lamps. Four digits of seven segments, with five people to a segment, gives 4 &times; 7 &times; 5 = 140 places, and each of the 140 regulars owns one of them for life. When the minute changes, a lookup table says which segments are lit, and only those people walk out. The rest carry on with their coffee.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-fig-digits.png"><img src="/assets/uploads/2026/12/city-clock-v2-fig-digits.png" alt="Three diagrams of the 140 standing places, showing 11:11 with 40 people, 09:25 with 110 and 08:08 with 130" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The 140 places, with the two fountains as the colon. The emptiest minute of the day is 11:11, which needs 40 people. The fullest is 08:08, which needs 130.</figcaption></figure>

<p>Beyond the square, up to 420 other residents keep daily routines of home, work, lunch and evenings out. Two methods get them around.</p>

<p><strong>Finding the way.</strong> Pavements, crossings and doorways form a weighted graph, searched with Dijkstra's algorithm. We run it backwards, from the destination outwards. That yields a tree of shortest paths to that place from everywhere in town, which is stored and shared, so the hundredth person walking to the bakery costs almost nothing.</p>

<p><strong>Not walking into each other.</strong> The best-known approach is the social force model of Helbing and Moln&aacute;r (1995), in which people accelerate as if pushed by one another. We use a simpler, position-based relative of it. Space is divided into cells 0.8 units wide, so each person only checks the nine cells around them. If two people are closer than 0.6 units, each is moved back by half of the overlap. If someone is approaching head-on within 1.14 units, both step to their own left. It gives up the emergent lane formation and pressure effects that make the full model scientifically interesting. In exchange it stays stable at any frame rate, which a clock has to be.</p>

<p>Traffic follows the same spirit. Each driver takes the highest speed from which it could still stop in the gap ahead:</p>

<p style="font-family:var(--mono);font-size:15px;line-height:1.9;padding:14px 18px;background:#f4f1ec;overflow-x:auto;white-space:nowrap;">v = &radic;( 2 b d )</p>

<p>where <em>d</em> is the clear distance and <em>b</em> a comfortable rate of braking. The same rule handles a queue, a red light, a level crossing and a raised canal bridge, because to the driver each one is simply a distance.</p>

<h2>A City Driven by Real World Data</h2>

<h3>Your Weather</h3>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-weather.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-weather.jpg" alt="The same square in sun, rain, fog and snow" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The same square in sun, rain, fog and snow. Which one you see depends on where you are.</figcaption></figure>

<p>The live forecast sets the cloud, rain, snow, fog and wind, and the windmill, the sails and the clouds all answer to it. Umbrellas go up in it, and the football is called off because of it. If you have a personal weather station you can connect it, and its readings take over from the forecast, so the town lives in your garden's weather.</p>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-mill.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-mill.jpg" alt="Drove Mill, a red brick windmill, with the harbour behind it" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-storm.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-storm.jpg" alt="The island of Tern Holm ringed by breaking waves in a storm" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>Drove Mill, turning to the live wind, and a storm coming in over Tern Holm.</figcaption>
</figure>

<h3>Your Tide</h3>

<p>The tide is the best example of data becoming a place. The app finds the nearest sea with a forecast, within about 110 km, and asks for 40 hours of sea level. The difficulty is that the values are hourly, while high water rarely falls on the hour. So wherever one value stands above both its neighbours, we pass a parabola through the three and take its peak. If the three levels are <em>x</em>, <em>y</em> and <em>z</em>, the peak lies this fraction of an hour from the middle one:</p>

<p style="font-family:var(--mono);font-size:15px;line-height:1.9;padding:14px 18px;background:#f4f1ec;overflow-x:auto;white-space:nowrap;">&delta; = ( x &minus; z ) / 2( x &minus; 2y + z )</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-fig-tide.png"><img src="/assets/uploads/2026/12/city-clock-v2-fig-tide.png" alt="Left, hourly sea levels over a day. Right, a parabola through the three highest values giving high water at 10:17" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Finding high water between hourly values. The sea levels here are illustrative.</figcaption></figure>

<p>The beach then turns height into distance. The upper shore slopes at about 1 in 27, but the flats beyond it slope at only 1 in 125, so once the water is on the flats every centimetre of fall draws the sea back by more than a metre. That geometry, rather than any animation, is why the ebb seems to hurry at a place like Hunstanton. Set the city somewhere on the Mediterranean and the water barely moves.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-tide.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-tide.jpg" alt="The pier at high water and at low water, side by side" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>High water and low water at the same pier, about six hours apart.</figcaption></figure>

<p>Everything else is a consequence of that one number. The river reverses. Fishing boats sit on the mud until they float. The ferry has a timetable, but only runs while there is water under her.</p>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-fishing.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-fishing.jpg" alt="A fishing boat with its crew hauling a net" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-ferry.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-ferry.jpg" alt="The ferry Drove Belle passing a yacht on the way to the island" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-yacht.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-yacht.jpg" alt="A yacht running before the wind under a red and white spinnaker" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-lifeboat.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-lifeboat.jpg" alt="The orange and blue lifeboat running down its slipway" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>Hauling nets, the ferry to the island, a yacht running before the wind, and the lifeboat going down the slip.</figcaption>
</figure>

<h3>Your Sky</h3>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-stars.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-stars.jpg" alt="A half-lit moon and constellation lines over the lit windows of the town" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Early evening on 16 November 2026, with the constellation lines switched on. The moon and stars are where they really were.</figcaption></figure>

<p>The sky is calculated, not downloaded. The sun, moon and planets come from their orbital elements, following Schlyter: Kepler's equation is solved by Newton's method for each body, the moon's longitude is corrected with twelve periodic terms for the pull of the sun, and its position is shifted for where you stand on the Earth, since the moon is close enough for that to matter. A catalogue of 3,833 stars is then turned by the local sidereal time and your latitude. A full moon throws shadows across the square, and a new moon leaves it to the lamps.</p>

<p>The aurora joins calculation to observation. We convert your position to geomagnetic latitude, then compare it with a threshold that moves about two degrees towards the equator for each step in NOAA's Kp index. Version 2.2 recalibrates this, as our first attempt was rather generous to London.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-aurora.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-aurora.jpg" alt="Green and red northern lights reflected in the sea beside the lighthouse" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Northern lights over Drove Head.</figcaption></figure>

<h2>A Murmuration with No Memory</h2>

<p>From October to March, in fair weather, starlings gather over the pier shortly before sunset: up to 2,800 of them on a computer and 1,200 on a phone.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-murmuration.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-murmuration.jpg" alt="Four views of a starling flock over the sea at sunset, changing from a long arch to a tight ball to a flat ribbon" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The same flock at four moments. It stretches, folds, gathers and flattens over Tern Holm.</figcaption></figure>

<p>The canonical way to do this is Reynolds's boids (1987), where each bird steers by three local rules: keep apart, fly the same way as your neighbours, and stay with the group. The empirical refinement came from Rome, where Ballerini and colleagues (2008) reconstructed real flocks in three dimensions and found that each starling attends to a fixed number of neighbours, about six or seven, however far away they are. Either way, every bird must find its neighbours in every frame, and remember where it was.</p>

<p>Ours do neither. Each bird is given a fixed random place <strong>r</strong> = (<em>x</em>, <em>y</em>, <em>z</em>) in a unit sphere, and a random number <em>w</em>. Its position at time <em>t</em> is then a single expression:</p>

<p style="font-family:var(--mono);font-size:15px;line-height:1.9;padding:14px 18px;background:#f4f1ec;overflow-x:auto;white-space:nowrap;"><strong>p</strong>(t) = <strong>c</strong>( t &minus; 3x &minus; 0.4w ) + R(t, x) [ <strong>s</strong>(t) &#8728; <strong>r</strong> ] + <strong>f</strong>(<strong>r</strong>, t) + &epsilon;(t, w)</p>

<ul>
<li><strong>c</strong> is a wandering path over the sea, built from sine waves whose periods do not divide into one another, so it does not visibly repeat. The delay is the important part. Birds at the front of the flock are several seconds further along the path than those at the back, so the body turns through a corner like a train rather than swinging round like a plank.</li>
<li><strong>s</strong> stretches and squeezes the sphere into a sheet, and R twists it, by a different amount along its length.</li>
<li><strong>f</strong> adds the folds, as waves travelling through the flock, and thins and thickens it from place to place.</li>
<li>&epsilon; is a small flutter that is different for every bird.</li>
</ul>

<p>Each bird's heading comes from evaluating the same expression a moment later and taking the difference. Its bank angle is another travelling wave, and because a banked bird shows more wing, that wave appears as the dark band that seems to run through a real flock. The birds arrive in nine parties over about eleven minutes, and pour down under the pier in seven waves.</p>

<p>All of this runs on the graphics card, in one drawing instruction, with no neighbour search and nothing carried from one frame to the next. It also means that the flock can be asked for at any moment, in any order. The cost is intellectual rather than visual. Nothing in our flock perceives anything. A falcon would pass straight through it. Reynolds and Ballerini explain why a murmuration holds together; we only describe what one looks like. The starlings that land in the parks by day are individual agents, because there you can walk up to them.</p>

<h2>Water, in Two Scales</h2>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-shallows.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-shallows.jpg" alt="Clear shallows between two timber jetties, with bright lines of focused sunlight on the seabed" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Clear shallows by the harbour jetties, with sunlight focused by the ripples on to the sand.</figcaption></figure>

<p>The swell is the sum of three wave trains running at angles to one another, with the crests sharpened and the troughs flattened. The same function is evaluated twice: once on the graphics card to shape the surface, and once in the main program to float the boats, which is why they ride the waves you can see. On top sit five octaves of finer chop, each shorter and lower than the last, and each travelling at the speed that deep-water gravity waves of its length should, with &omega;&sup2; proportional to <em>k</em>. Long waves therefore outrun short ones, and the surface never looks like a sliding texture.</p>

<p>Its colour is optics. Reflection follows Schlick's (1994) approximation to the Fresnel equations, with a slightly softer exponent than his, so distant water carries the sky while the water at your feet is clear. What is not reflected is absorbed exponentially with the length of the path through the water, after Beer and Lambert, and the sight line is bent at the surface so that the seabed shifts as ripples pass above it.</p>

<h2>What Is Real, and What It Does</h2>

<div style="overflow-x:auto;margin-bottom:28px;">
<table style="border-collapse:collapse;width:100%;min-width:560px;font-size:16px;line-height:1.45;text-align:left;">
<thead><tr style="border-bottom:1px solid #14110f;"><th style="padding:10px 16px 10px 0;">Real data</th><th style="padding:10px 16px 10px 0;">Source</th><th style="padding:10px 0;">In the city</th></tr></thead>
<tbody>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Weather</strong></td><td style="padding:10px 16px 10px 0;"><a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a></td><td style="padding:10px 0;">Cloud, rain, snow, fog, wind and the turning of the mill</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Your weather station</strong></td><td style="padding:10px 16px 10px 0;"><a href="https://www.wunderground.com" target="_blank" rel="noopener">Weather Underground</a></td><td style="padding:10px 0;">Temperature, wind, pressure and rain from your own garden</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Tide and waves</strong></td><td style="padding:10px 16px 10px 0;">Open-Meteo's marine forecast</td><td style="padding:10px 0;">How far the sea goes out, how rough it is, and when the ferry sails</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Sun, moon and planets</strong></td><td style="padding:10px 16px 10px 0;">Calculated in the app</td><td style="padding:10px 0;">Every shadow, the colour of the evening and the light of the moon</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Stars</strong></td><td style="padding:10px 16px 10px 0;"><a href="https://github.com/ofrohn/d3-celestial" target="_blank" rel="noopener">d3-celestial</a></td><td style="padding:10px 0;">The night sky over the town</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>Aurora</strong></td><td style="padding:10px 16px 10px 0;"><a href="https://www.swpc.noaa.gov" target="_blank" rel="noopener">NOAA</a></td><td style="padding:10px 0;">Northern lights, when they might be seen from where you are</td></tr>
<tr style="border-bottom:1px solid #e2ded8;vertical-align:top;"><td style="padding:10px 16px 10px 0;"><strong>The date</strong></td><td style="padding:10px 16px 10px 0;">The calendar</td><td style="padding:10px 0;">Crops, lambs, school terms, cricket and starlings</td></tr>
</tbody>
</table>
</div>

<h3>Places to Go Inside</h3>

<p>You can also walk into some of it. Catch the express at Central, ride on the top deck of a bus, take the ferry to the inn on the island, or call at Tempus &amp; Daughter, where every clock in the shop is right.</p>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-central.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-central.jpg" alt="A blue steam express at Central Station under a glass roof" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-top-deck.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-top-deck.jpg" alt="The view down a street from the top deck of a red bus" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-tern-inn.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-tern-inn.jpg" alt="The Tern Inn lit up at night with festoon lights" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-clockmaker.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-clockmaker.jpg" alt="Inside the clockmaker’s shop, where every clock shows the same time" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>Central Station, the top deck, the Tern Inn, and the clockmaker’s.</figcaption>
</figure>

<h3>The Version 2 Screenshots</h3>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-01.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-01.jpg" alt="The city tells the time" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-02.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-02.jpg" alt="Your coast’s own tides" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-03.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-03.jpg" alt="Your own weather station" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-04.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-04.jpg" alt="A light to guide boats home" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-05.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-05.jpg" alt="Whatever your sky is doing" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-06.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-06.jpg" alt="Everyone has a trade" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-07.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-07.jpg" alt="Someone behind every counter" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-08.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-08.jpg" alt="News from your own city" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-09.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-09.jpg" alt="Night falls when yours does" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-20-10.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-20-10.jpg" alt="Farms that follow the seasons" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>The full Version 2 set from the App Store. Select any picture to see it larger.</figcaption>
</figure>

<h2>Coming in 2.2: Out into the Country</h2>

<p>Version 2 gave the town an edge. Version 2.2 follows the railway, the canal and the lanes out past it. The interest here is in connection: coal, brick, flour and people now move between places that need them, by rail, water and road, and it has turned a little <em>Transport Tycoon</em>. Everything below is from the build in testing.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-viaduct.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-viaduct.jpg" alt="A blue steam express crossing a tall red brick viaduct over a brook, with the sea on the horizon" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The express crossing Withy Vale. The viaduct has a country halt, a water mill and, on the hill behind, an observatory.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-country.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-country.jpg" alt="Fields and hedgerows running out to the viaduct, with the town and sea in the distance" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The fields between the town and the viaduct. Every hedge now has leaves, turns with the season and carries snow.</figcaption></figure>

<p>The hedges are a small study in attention. There are 3,796 stretches of them, far too many to cover in leaves. So all of them get a simple shape, and only the 650 or so nearest to you are dressed with foliage, which is laid again as you move. It is the same economy a landscape painter uses.</p>

<h3>Coal, Bricks and Boats</h3>

<p>The canal used to stop at the edge of the map. It now runs on through working locks to a colliery, a brickworks, a boatyard and the river. Coal leaves the pit by rail and by water, lorries carry it into town, and boats load bricks at the wharf.</p>

<p>In the town, six streets cross the water on bridges too low for a boat, so each one now lifts. A boat asks for its bridge about eleven metres out. The lights flash, the barriers come down, and the leaves stay down until the last car and the last pedestrian are clear. To a boat, a closed bridge is a distance like any other, so the braking rule from earlier serves here as well. In a simulated 22 minutes the bridges opened 70 times, no boat was held up for more than eight seconds, and the longest any car waited was 81 seconds.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-colliery.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-colliery.jpg" alt="A colliery with winding gear, engine house, chimney, screens and spoil tip beside a canal" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Long Drove Colliery, with the town on the horizon.</figcaption></figure>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-pitvillage.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-pitvillage.jpg" alt="Rows of brick miners’ terraces with the colliery behind" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-brickworks.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-brickworks.jpg" alt="A brickworks with a kiln, tall chimney, drying sheds, clay pit and canal basin" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>Long Drove, the pit village, and Westfield Brickworks with its clay pit, kiln and basin.</figcaption>
</figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-houseboats.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-houseboats.jpg" alt="Painted narrowboats moored along a canal at dusk with lights in their windows" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Life on the water. The houseboats on Long Reach at dusk.</figcaption></figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-fire.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-fire.jpg" alt="People sitting on logs around a fire under festoon lights beside the canal" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The evening fire on the bank. The smoke follows your wind, and on a still night it goes straight up.</figcaption></figure>

<h3>Where the Smoke Goes</h3>

<p>Version 2.2 also puts every chimney, engine and funnel under one wind. Here is the brickworks stack at three wind speeds.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-smoke-wind.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-smoke-wind.jpg" alt="The brickworks chimney three times: smoke rising straight up, leaning over, and streaming away almost level" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The same chimney in a calm, at 15 km/h and at 40 km/h.</figcaption></figure>

<p>This stack has 24 puffs, spaced evenly through a shared life cycle. If <em>a</em> is the age of a puff, from 0 to 1, and <em>U</em> is the wind speed, then its drift and rise are</p>

<p style="font-family:var(--mono);font-size:15px;line-height:1.9;padding:14px 18px;background:#f4f1ec;overflow-x:auto;white-space:nowrap;">drift = 17 k(U) a&sup2; &nbsp;&nbsp;&nbsp;&nbsp; rise = 7.4 m(U) a</p>

<p>where <em>k</em> grows with the wind from zero, and <em>m</em> falls as the wind strengthens, from 1.32 in a calm to 0.48 in a strong breeze of 45 km/h. Wind also increases the wobble, and rain thins the plume. In still air <em>k</em> is zero, so the smoke has nowhere to go but up.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-fig-plume.png"><img src="/assets/uploads/2026/12/city-clock-v2-fig-plume.png" alt="Line chart of plume centrelines in a calm and at 5, 15 and 40 km/h, with a dashed two-thirds law curve beside the 15 km/h plume" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Plume centrelines from the formulae above, leaving out gusts and turbulence. The dashed line has the shape given by the two-thirds law.</figcaption></figure>

<p>How does that compare with real plumes? In the standard account, by Briggs (1969), a buoyant plume bent over by the wind rises in proportion to the two-thirds power of distance downwind, and inversely with wind speed. Eliminate <em>a</em> from our two expressions and the rise goes as the square root of distance: an exponent of a half rather than two-thirds. Our plumes therefore climb a little too eagerly near the stack and level off a little too soon. The puffs do widen in proportion to their height, as the entrainment theory behind Briggs's formula expects. It is a caricature, but one that leans the right way for the right reason.</p>

<h3>A Working Port and a Day at the Lido</h3>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-port.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-port.jpg" alt="A red coastal tanker moored alongside a quay with a crane, a warehouse and a customs house" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>Eastgate, the new deep-water port, with the tanker Fenland Star alongside.</figcaption></figure>

<p>A cargo ship and a small coastal tanker take turns at the quay. Each comes up over the horizon, runs in, stops, is swung through a right angle by the tug and is laid alongside, then goes back out by a separate lane. Their voyages are timetables rather than agents. Position is a function of the clock alone, with the two ships set half a cycle apart, so we could check the whole 15-minute round in advance and confirm that they never come within 60 metres of each other. The curvature of the Earth is borrowed too: beyond a certain distance each hull is lowered by an amount that grows with the square of the distance, so the hull goes first and the funnel last.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-lido.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-lido.jpg" alt="A white and turquoise Art Deco lido beside the beach" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The Seaside Lido, 1936.</figcaption></figure>

<p>Behind the beach are gardens, crazy golf and a bowls club, where four players and a marker bowl proper ends through the day. Even this has a little mechanics in it. A wood slowing under steady friction has covered 1 &minus; (1 &minus; <em>p</em>)&sup2; of its distance after a fraction <em>p</em> of its journey, and the bias is added as a sideways curve that grows as the wood slows, which is when it tells on a real green. Beside the green is one of our favourite additions: an old sea mine, painted red and white as a collecting box, as you still find on some British seafronts. It is modelled on a photograph of a real one.</p>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-bowls.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-bowls.jpg" alt="A bowler in whites bending to deliver a wood on a striped bowling green" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-mine.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-mine.jpg" alt="A red and white sea mine on a plinth reading Please Help the Lifeboat, in a ring of flowers" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>A delivery at the Promenade Bowls Club, and the sea mine. Please help the lifeboat.</figcaption>
</figure>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-gardens.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-gardens.jpg" alt="The seafront gardens with a bowling green, pavilion, crazy golf and the sea mine in its flower bed" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The seafront gardens, with a train on its way past.</figcaption></figure>

<h3>And a Few Landmarks</h3>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-waterworks.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-waterworks.jpg" alt="An octagonal red brick water tower with a black iron tank, beside a pump house with a smoking chimney" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>The City Waterworks, 1889. The beam engine turns behind the tall windows, and its chimney follows the same wind as all the others.</figcaption></figure>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a href="/assets/uploads/2026/12/city-clock-v2-library.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-library.jpg" alt="A red brick Carnegie library with a stone portico and a red bus outside" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-observatory.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-observatory.jpg" alt="A stone observatory with a green copper dome on a hilltop" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-shed.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-shed.jpg" alt="A green tank engine being turned on a turntable outside a brick engine shed, with sheep and a village beyond" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-martello.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-martello.jpg" alt="A round brick Martello tower on the beach" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>The Carnegie library, the hilltop observatory, whose dome opens on clear nights, the steam shed and its turntable, and a Martello tower.</figcaption>
</figure>

<p>There is also a reason to go looking. The Spotter's Almanac is a notebook with 18 stamps to collect, a lost item to find each day, and a daily photograph to take for the front page of the City Chronicle.</p>

<h3>New Screenshots for 2.2</h3>

<figure style="margin:28px 0;">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
    <a style="grid-column:1/-1;" href="/assets/uploads/2026/12/city-clock-v2-store-22-02.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-22-02.jpg" alt="Country beyond the city: steam trains cross the viaduct at Withy Vale" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-22-04.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-22-04.jpg" alt="Ships in from the sea: over the horizon, round the breakwater and alongside" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-22-06.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-22-06.jpg" alt="A pit village up the line: coal leaves by rail and by canal" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-22-07.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-22-07.jpg" alt="Life on the water: houseboats, woodsmoke and a fire on the bank" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
    <a href="/assets/uploads/2026/12/city-clock-v2-store-22-08.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-store-22-08.jpg" alt="A day at the lido: swimming, bowls and crazy golf along the front" loading="lazy" style="width:100%;max-height:none;display:block;" /></a>
  </div>
  <figcaption>The five new scenes for the 2.2 App Store page.</figcaption>
</figure>

<h2>An Invented Town with a Real Sky</h2>

<p>What kind of model is this? It is not a digital twin in the strict sense. Batty (2018) pointed out the difficulty with that sense: models work by leaving things out, so a perfect mirror of a system would be closer to the system itself than to a model of it. City Clock 3D inverts the usual arrangement. The built form, which most urban twins labour to get right, is invented from end to end. The environment, which they often leave out, is real. It shares its weather, tide, sun and stars with an actual place, and it responds to them.</p>

<p>Nor is it an explanation. Epstein (1999) set the standard for generative social science: to explain a pattern, show how it could grow from the interactions of plausible agents. By that test the crowd in the square goes part of the way, and the starlings fail completely, however convincing they look. We find that instructive. As urban models become more beautiful, it becomes harder to tell from the picture which parts have been simulated, which merely drawn and which observed. Those of us who build them should say so.</p>

<p>What the town offers instead is a way of living alongside environmental data. Leave it on a shelf for a week and you start to notice the tide.</p>

<p>It began as a flat plan in March, drawn from directly above with coloured dots for people, and the idea has not changed since.</p>

<figure class="wp-block-image size-large" style="margin:28px 0;"><a href="/assets/uploads/2026/12/city-clock-v2-flat.jpg"><img src="/assets/uploads/2026/12/city-clock-v2-flat.jpg" alt="The original 2D City Clock seen from directly above, with people forming the time between two fountains" loading="lazy" style="width:100%;max-height:none;" /></a>
<figcaption>May 2026. The original <a href="https://digitalurban.org/city-clock/">City Clock</a>, in two dimensions.</figcaption></figure>

<p>It is still built entirely in code, with no 3D models: every house, boat, bus and seagull is made when the page opens, using <a href="https://threejs.org" target="_blank" rel="noopener">three.js</a> and <a href="https://github.com/dgreenheck/ez-tree" target="_blank" rel="noopener">ez-tree</a>. We write it in conversation with AI tools, one build at a time, and judge every build by eye.</p>

<h2>Where to Find It</h2>

<ul>
<li><strong>iPhone and iPad (free, Version 2 live now, Mac to follow):</strong> <a href="https://apps.apple.com/gb/app/id6846771477" target="_blank" rel="noopener">City Clock 3D on the App Store</a></li>
<li><strong>In your browser:</strong> <a href="https://digitalurban.org/city-clock-3d/">digitalurban.org/city-clock-3d</a></li>
<li><strong>The film:</strong> <a href="https://youtu.be/GU29hBJqxLc" target="_blank" rel="noopener">A Living City Driven by Real World Data</a>, on the <a href="https://www.youtube.com/@digital-urban?sub_confirmation=1" target="_blank" rel="noopener">Digital Urban YouTube channel</a></li>
<li><strong>The code:</strong> <a href="https://github.com/digitalurban/city-clock-3d" target="_blank" rel="noopener">github.com/digitalurban/city-clock-3d</a></li>
<li><strong>Where it started:</strong> <a href="/blog/2026/12/16/city-clock-3d-a-living-town-where-the-people-tell-the-time/">our post on Version 1</a></li>
</ul>

<p>Version 2.2 will follow as a free update. The time is always correct. The people still have no idea they are a clock.</p>

<h2>References</h2>

<ul>
<li>Ballerini, M. et al. (2008) Interaction ruling animal collective behavior depends on topological rather than metric distance: evidence from a field study. <em>PNAS</em>, 105(4), 1232&ndash;1237. <a href="https://doi.org/10.1073/pnas.0711437105" target="_blank" rel="noopener">doi:10.1073/pnas.0711437105</a></li>
<li>Batty, M. (2018) Digital twins. <em>Environment and Planning B: Urban Analytics and City Science</em>, 45(5), 817&ndash;820. <a href="https://doi.org/10.1177/2399808318796416" target="_blank" rel="noopener">doi:10.1177/2399808318796416</a></li>
<li>Briggs, G. A. (1969) <em>Plume Rise</em>. US Atomic Energy Commission. <a href="https://www.osti.gov/servlets/purl/4743102" target="_blank" rel="noopener">osti.gov</a></li>
<li>Epstein, J. M. (1999) Agent-based computational models and generative social science. <em>Complexity</em>, 4(5), 41&ndash;60.</li>
<li>Helbing, D. and Moln&aacute;r, P. (1995) Social force model for pedestrian dynamics. <em>Physical Review E</em>, 51(5), 4282&ndash;4286. <a href="https://doi.org/10.1103/PhysRevE.51.4282" target="_blank" rel="noopener">doi:10.1103/PhysRevE.51.4282</a></li>
<li>Reynolds, C. W. (1987) Flocks, herds, and schools: a distributed behavioral model. <em>Computer Graphics</em>, 21(4), 25&ndash;34. <a href="https://doi.org/10.1145/280811.281008" target="_blank" rel="noopener">doi:10.1145/280811.281008</a></li>
<li>Schlick, C. (1994) An inexpensive BRDF model for physically-based rendering. <em>Computer Graphics Forum</em>, 13(3), 233&ndash;246. <a href="https://doi.org/10.1111/1467-8659.1330233" target="_blank" rel="noopener">doi:10.1111/1467-8659.1330233</a></li>
<li>Schlyter, P. How to compute planetary positions. <a href="https://stjarnhimlen.se/comp/ppcomp.html" target="_blank" rel="noopener">stjarnhimlen.se</a></li>
</ul>
