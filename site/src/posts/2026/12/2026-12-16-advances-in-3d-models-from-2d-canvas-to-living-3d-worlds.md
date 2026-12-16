---
title: "Advances in 3D Models: From 2D Canvas to Living 3D Worlds with Aqua Clock Vr2 and City Clock"
date: 2026-12-16 09:00:00
slug: "advances-in-3d-models-from-2d-canvas-to-living-3d-worlds"
permalink: "/blog/2026/12/16/advances-in-3d-models-from-2d-canvas-to-living-3d-worlds/"
author: "Andy"
categories: ["3D", "AI", "Making"]
tags: ["3D", "AI", "WebGL", "Three.js", "Agent-Based Models", "Aqua Clock", "City Clock", "spatial computing", "digital twins", "clock"]
excerpt: "Regular readers of Digital Urban know we have been tracking 3D modelling for two decades. With Aqua Clock Vr2 now live on the App Store and City Clock in review, 3D is rapidly becoming the new 2D for AI models."
hero: "/assets/uploads/2026/12/aqua-clock-vr2-banner.jpg"
---

<p>Regular readers of Digital Urban will know two things about this site: we have been tracking 3D urban modelling, game engines, and virtual worlds for the best part of twenty years, and I have a persistent fondness for unusual clocks. From early VRML and SketchUp experiments through to Unity, Unreal, and 3D printed horology like <a href="/blog/2026/11/11/time2-an-open-source-3d-printed-clock-with-key-winding-and-a-bell/">TIME2</a>, the technical barrier to building a convincing, interactive 3D environment has always been steep.</p>

<p>Over the last nine months, that barrier has quietly collapsed. <strong>Aqua Clock Vr2</strong> is now live on the <a href="https://apps.apple.com/gb/app/aqua-clock/id6760460959" target="_blank" rel="noopener">Apple App Store</a> for iPhone, iPad, and Mac, and playable directly in the browser at <a href="https://digitalurban.org/Aqua_Clock_Web/" target="_blank" rel="noopener">digitalurban.org/Aqua_Clock_Web</a>. Behind the fish and the glass tank, it is really a case study in something much broader: the rapid advances in AI models' ability to reason about, construct, and debug real-time 3D worlds.</p>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/aqua-clock-vr2-banner.jpg" alt="Aqua Clock Vr2 promotional banner showing the 3D rimless aquarium with overhead LED lighting" />
<figcaption>Aqua Clock Vr2: full 360° Rimless 3D aquarium running in WebGL2 across iPhone, iPad, Mac, and the browser.</figcaption></figure>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5em 0;border-radius:12px;">
  <iframe src="https://www.youtube.com/embed/PUaQZN0tAxk" title="Aqua Clock Vr2: Where the Fish Tell the Time" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<h2>3D is the New 2D for Models</h2>

<p>When we built the original Aqua Clock back in March, getting 28 fish to run Craig Reynolds' boids algorithm on a 2D HTML5 Canvas and assemble into seven-segment digits every minute felt like a milestone for conversational coding. At the time, 2D was the sweet spot. Ask a model to step into real-time 3D, with shaders, lighting, camera orbits, and spatial collision, and things quickly unravelled. Meshes clipped into one another, coordinate frames drifted apart, and fixing one visual glitch usually introduced two more.</p>

<p>What has changed in the space of a single year is spatial coherence. Modern frontier models can now hold a full Three.js and WebGL2 scene graph in working memory, reason cleanly across world space and local object transforms, and couple custom GLSL shaders directly to live simulation physics. In short, 3D is becoming the new 2D for models.</p>

<blockquote><p>The real advance in 3D AI right now is not just generating static meshes from a prompt, it is building living, procedural 3D worlds whose geometry, shaders, and agents actually obey spatial rules.</p></blockquote>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/vr2-rimless.jpg" alt="Rimless 3D low-iron glass aquarium view in Aqua Clock Vr2" />
<figcaption>Rimless 3D mode: low-iron glass walls, suspended overhead LED shafts, deep sand bed, and a glass-calm waterline.</figcaption></figure>

<h2>Procedural Worlds, Real Physics, and Spatial Honesty</h2>

<p>In Aqua Clock Vr2, almost everything you see is generated procedurally in code, keeping the entire offline-capable bundle under a megabyte of JavaScript and GLSL while running smoothly at 60 fps. That forced a very different level of 3D discipline:</p>

<ul>
<li><strong>Multi-species 3D Agent-Based Models:</strong> Up to 240 schooling fish (Neon, Cardinal, or Ember Tetras in freshwater; Lyretail Anthias, Damselfish, or Royal Grammas in the coral reef) steer in full 3D, breaking formation every minute to spell the time in open water while slower centrepiece fish (Angelfish, Turquoise Discus, Koi Angelfish, Clownfish, Blue and Yellow Tangs) weave around them.</li>
<li><strong>Benthic terrain and collision:</strong> Red Claw Crabs, Amano Shrimp, and Nerite Snails walk the procedural sand heightmap, climb weathered rocks using mesh raycasting, and steer around one another rather than passing through.</li>
<li><strong>True rotated-rock geometry wrapping:</strong> Rather than approximating rocks with simple boxes, aquatic plants transform into each boulder's exact inverse matrix so leaves wrap cleanly around rotated 3D stones and curve naturally beneath the waterline in the current.</li>
<li><strong>Physically motivated GLSL water:</strong> Early water shaders looked far too turbulent for a desktop tank. The final surface is glass-calm across the rimless tank, with gentle capillary ripples originating strictly where the live air-stone bubble column and water pump outflow physically disturb the surface, linked directly to a 0 to 100% aeration slider.</li>
</ul>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/vr2-clock.jpg" alt="Shoal of fish gathered into 3D digits inside the freshwater planted tank" />
<figcaption>On the minute: the 3D shoal abandons natural schooling to form crisp seven-segment digits in open water.</figcaption></figure>

<p>Adding a <strong>Double-Tap to Follow</strong> camera, where you can drop right down to the sand and track a single crab, shrimp, snail, or fish up close, proved to be the best stress test for 3D fidelity. Close-up cameras are unforgiving: any floating foot, clipped pincer, or stray leaf piercing a boulder shows up immediately. The fact that these coupled geometry, shader, and agent issues can now be diagnosed and solved conversationally in a single session is a genuine step change.</p>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/vr2-crab.jpg" alt="Close-up follow camera tracking a Red Claw Crab on open sunlit sand" />
<figcaption>Follow-cam close-up: tracking a Red Claw Crab across the sunlit sand bed alongside passing Amano Shrimp.</figcaption></figure>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/vr2-reef.jpg" alt="Saltwater Coral Reef biome with Clownfish, Tangs, Flame Angel, and swaying anemones" />
<figcaption>Two biomes in one codebase: switching from the planted freshwater riverscape to the saltwater coral reef.</figcaption></figure>

<h2>From Aquariums to Urban Canvases: City Clock in Review</h2>

<p>Of course, on Digital Urban our real fascination is with cities, and the exact same advances in 3D Agent-Based Models apply directly to urban environments. Swap fish for pedestrians, boulders for architectural blocks, and return currents for street corridors, and you are looking at the foundations of real-time crowd simulation and digital twins.</p>

<p><strong>City Clock</strong> takes that exact idea and places it in a miniature 3D city plaza, where individual pedestrian agents wander, gather, and navigate the urban fabric before converging every minute into living typography across the square. City Clock is <strong>currently in review on the Apple App Store</strong>, and you can watch the preview below.</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5em 0;border-radius:12px;">
  <iframe src="https://www.youtube.com/embed/QcLvSfVsz3Q" title="City Clock: Where the People Tell the Time" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<p>There is a clear thread running between these projects and our recent special issue on <a href="/blog/2026/11/11/the-urban-canvas-spatial-computing-in-planning-analysing-and-representing-the-cityscape/">The Urban Canvas</a>: treating 3D space not merely as a static render to look at, but as a living, responsive medium where agents and data inhabit the same scene.</p>

<h2>Where 3D Models Go Over the Next Twelve Months</h2>

<p>If nine months took us from a 28-fish 2D canvas to full 360° procedural 3D ecosystems shipping across web, iOS, iPadOS, and macOS, the next twelve months look set to reshape how we prototype 3D worlds altogether:</p>

<ul>
<li><strong>Closed-loop visual verification:</strong> Models will not just write Three.js or shader code, they will render viewpoints, inspect their own frames for clipping, lighting balance, and realism, and refine the 3D scene autonomously.</li>
<li><strong>WebGPU and massive agent scale:</strong> Moving from hundreds of CPU-steered agents to tens of thousands of GPU-driven agents in a browser tab will make genuine neighbourhood-scale and city-scale simulations trivial to run and share via a URL.</li>
<li><strong>Live urban telemetry bound directly to 3D scenes:</strong> Connecting real-time MQTT sensors, transport feeds, weather, and pedestrian counts directly into procedural 3D environments will become a conversational afternoon task rather than a multi-month engineering project.</li>
<li><strong>Richer, context-aware agents:</strong> Blending fast geometric steering with lightweight neural decision-making will let simulated crowds and ecosystems react to weather, congestion, and changing urban conditions rather than purely mechanical rules.</li>
</ul>

<p>As the friction of building real-time 3D worlds drops toward zero, the interesting question shifts from <em>can we build it in 3D?</em> to <em>what is worth building?</em> Aesthetic restraint, spatial intuition, and knowing when to dial a dramatic wave back into calm glass water remain firmly human skills.</p>

<h2>Try Aqua Clock Vr2</h2>

<ul>
<li><strong>Apple App Store (iPhone, iPad &amp; Mac):</strong> <a href="https://apps.apple.com/gb/app/aqua-clock/id6760460959" target="_blank" rel="noopener">Download Aqua Clock</a> <em>(City Clock is currently in review on the Apple App Store)</em></li>
<li><strong>Live in your browser:</strong> <a href="https://digitalurban.org/Aqua_Clock_Web/" target="_blank" rel="noopener">digitalurban.org/Aqua_Clock_Web</a></li>
<li><strong>Aqua Clock Vr2 on YouTube:</strong> <a href="https://youtu.be/PUaQZN0tAxk" target="_blank" rel="noopener">Watch the showcase film</a></li>
<li><strong>City Clock on YouTube:</strong> <a href="https://youtu.be/QcLvSfVsz3Q" target="_blank" rel="noopener">Watch the City Clock preview</a></li>
</ul>
