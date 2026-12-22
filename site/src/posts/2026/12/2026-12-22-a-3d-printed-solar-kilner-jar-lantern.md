---
title: "A 3D Printed Solar Kilner Jar Lantern"
date: 2026-12-22 17:30:00
slug: "a-3d-printed-solar-kilner-jar-lantern"
permalink: "/blog/2026/12/22/a-3d-printed-solar-kilner-jar-lantern/"
author: "Andy"
categories: ["Making", "3D Printing"]
tags: ["lantern", "solar", "Kilner", "3D Printing", "Fusion 360", "Printables", "Electronics"]
excerpt: "A minimalist 3D printed dusk-to-dawn solar lantern built around an inverted frosted 1-litre Kilner preserve jar, a single horizontal 38 mm Edison LED filament, and six solder joints."
hero: "/assets/uploads/2026/12/kilner-lanterns-hero-16x10.jpg"
---

<p>Earlier this year I spent a few evenings in Autodesk Fusion designing a solar garden lantern around one of the most reliable glass diffusers you can buy: a standard <strong>1-litre Kilner Preserve Jar</strong>. Turned upside down and screwed straight into a 3D printed thread, the jar becomes a clean, weather-friendly globe with a warm glow once you give the glass a light coat of frosted spray paint.</p>

<p>The white prototype has been sitting outside in the garden for months now, quietly charging by day and switching itself on every evening. I have finally tidied up the STLs, double-checked the wiring inside the working build, and put the files up on <a href="https://www.printables.com/model/1971338-solar-kilner-jar-lantern-dusk-to-dawn-3d-printed-e" target="_blank" rel="noopener">Printables</a>.</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5em 0;border-radius:12px;">
  <iframe src="https://www.youtube.com/embed/prvgbtwQr9o" title="A 3D Printed Solar Kilner Jar Lantern" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<h2>The Mechanical Design</h2>

<p>Rather than hiding a jar inside a cage, the inverted Kilner jar screws directly into a 110 mm cylindrical printed base with a rounded upper shoulder. An arched carry handle pivots on two printed end caps, a 45-degree angled bezel holds a 5V micro solar panel on the front shoulder, and a bayonet twist-lock bottom cap seals the electronics bay while keeping the 18650 cell easy to reach.</p>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/kilner-simple-solar-studio.jpg" alt="Studio render of the 3D printed Solar Kilner Jar Lantern in matte cream and mustard yellow with a single horizontal 38 mm warm LED on its twin-post printed holder" />
<figcaption>The Solar Kilner Jar Lantern: inverted frosted 1L Kilner jar, angled 5V solar panel, arched carry handle, and a single horizontal 38 mm Edison LED filament.</figcaption></figure>

<p>Inside the jar, a 100 mm tall twin-post printed LED holder (<code>Bulbv2_LED_Holder.stl</code>) supports a single <strong>38 mm rigid 3V LED filament</strong> horizontally across the top. At 2700K warm white, diffused through two light coats of <strong>Rust-Oleum Frosted Glass Spray Paint</strong>, it looks far closer to an old filament bulb or oil lamp than a typical cold-white garden solar light.</p>

<p>Inside the twist-lock bottom cap, there is a dedicated snap-in cradle for a standard 18650 battery holder and two screw posts for the solar controller board, so everything stays tidy without a tangle of hot glue.</p>

<h2>Four Parts, Six Solder Joints</h2>

<p>The electronics are deliberately simple and set-and-forget. There are no switches, no external ports, and no extra resistors to calculate — the off-the-shelf <strong>NJH-CD3</strong> 3.7V solar lamp control board already includes battery protection, automatic dusk-to-dawn sensing (using the solar panel voltage dropping to 0V as its light sensor), and onboard LED current-limiting resistors:</p>

<ul>
<li><strong>Glass Jar:</strong> Kilner Preserve Jar 1L (1000 ml) + Rust-Oleum Frosted Glass Spray Paint</li>
<li><strong>Solar Panel:</strong> FellDen 5V micro polycrystalline solar panel (<code>5P5VWIRES</code>)</li>
<li><strong>Solar Controller:</strong> POFET 3.7V lithium solar lamp control board (<code>NJH-CD3</code>)</li>
<li><strong>Battery:</strong> 3.7V 18650 3300 mAh button-top cell in a Hailege wired holder</li>
<li><strong>Light:</strong> 1× Gadpiparty 38 mm rigid 3V (120 mA) warm-white 2700K LED filament mounted horizontally across the top of <code>Bulbv2_LED_Holder.stl</code></li>
</ul>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/circuit-simple-solar.png" alt="Circuit diagram for the Solar Kilner Jar Lantern showing the 5V solar panel, POFET NJH-CD3 3.7V controller, 18650 cell, and single 38 mm 3V LED filament" />
<figcaption>The complete circuit: just six solder pads on the NJH-CD3 board (S+/S-, B+/B-, L+/L-). No external resistor needed.</figcaption></figure>

<blockquote><p>Six solder joints, four off-the-shelf parts, and a 1-litre Kilner jar — and it has been quietly lighting the garden table all summer and autumn.</p></blockquote>

<h2>Build One</h2>

<p>All seven STL files, print settings, and assembly notes are free to download on <a href="https://www.printables.com/model/1971338-solar-kilner-jar-lantern-dusk-to-dawn-3d-printed-e" target="_blank" rel="noopener">Printables</a>. Everything prints cleanly at 0.2 mm layer height with minimal supports. If you plan to leave it outdoors year-round, print the base and solar bezel in PETG or ASA and put a small dab of silicone or hot glue around the solar wire entry hole to keep rainwater out.</p>

<figure class="wp-block-image size-large"><img src="/assets/uploads/2026/12/kilner-lanterns-hero-16x10.jpg" alt="Solar Kilner Jar Lanterns glowing on a weathered oak garden table at dusk" />
<figcaption>At dusk on the garden table: the simple dusk-to-dawn edition (left) alongside an experimental dimmer-switch variant (right).</figcaption></figure>

<p>If you build one, please post a make on <a href="https://www.printables.com/model/1971338-solar-kilner-jar-lantern-dusk-to-dawn-3d-printed-e" target="_blank" rel="noopener">Printables</a> — I would love to see where it ends up.</p>
