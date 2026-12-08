---
title: Godot for Apple Vision Pro
excerpt: Godot 4.8 can export XR games and apps to Apple Vision Pro.
categories: ["news"]
author: Bastiaan Olij
image: /storage/blog/covers/apple-vision-pro-support-godot-xr.jpg
image_caption_title: Apple Vision Pro
image_caption_description: Godot on Apple Vision Pro
date: 2026-12-01 12:00:00
collaboration: true
---

Starting with Godot 4.8, projects built with Godot's [XR platform](https://docs.godotengine.org/en/stable/tutorials/xr/setting_up_xr.html) run natively on [Apple Vision Pro](https://www.apple.com/apple-vision-pro/) (both M2 and M5).

Whether you are porting an existing project or starting a new one, you can make the most of Apple Vision Pro with Godot.

## Immersive games

Godot XR projects that use the Mobile renderer can run as immersive apps on visionOS.

Godot supports all the immersion styles of visionOS: full, mixed, and progressive. If you are not yet familiar with visionOS, you can learn more about [the design of Immersive experiences](https://developer.apple.com/design/human-interface-guidelines/immersive-experiences) on Apple Vision Pro.

<video autoplay loop muted playsinline title="Godot diorama in augmented reality">
  <source src="/storage/app/media/visionos/godot-visionos-diorama-ar-tap.mp4" type="video/mp4">
</video>

For more information about bringing your existing XR project to visionOS, see [Exporting for visionOS](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_visionos.html#doc-exporting-for-visionos).

## Godot in a volume, alongside other apps

You can also present Godot games in a [visionOS volume](https://developer.apple.com/design/human-interface-guidelines/windows#visionOS-volumes) with the [GodotRealityKit plug-in](https://github.com/apple/plugins-for-godot/tree/main/godotrealitykit). On visionOS, volumetric windows allow your game to run alongside other apps in the shared-space.

<video autoplay loop muted playsinline title="A Godot diorama in a volume window">
  <source src="/storage/app/media/visionos/godot-visionos-realitykit.mp4" type="video/mp4">
</video>

You can port games such as [DOGWALK](https://studio.blender.org/projects/dogwalk/) from [Blender Studios](https://studio.blender.org/welcome/), rendering here using GodotRealityKit.

<video autoplay loop muted playsinline title="DOGWALK in a volume window">
  <source src="/storage/app/media/visionos/godot-realitykit-dogwalk.mp4" type="video/mp4">
</video>

You can get started with **GodotRealityKit** on [GitHub apple/plugins-for-godot](https://github.com/apple/plugins-for-godot/tree/main/godotrealitykit). You can also try the [DOGWALK project](https://studio.blender.org/blog/dogwalk-for-visionos/), modified to use GodotRealityKit.

The [PHASE](https://developer.apple.com/documentation/phase) plugin also gives you immersive audio on visionOS and other Apple platforms.

### Choose your renderer

You have the choice between two rendering modes with Godot on visionOS:

- rendering with Godot's [Mobile renderer](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html)  
- rendering with visionOS' [RealityKit](https://developer.apple.com/documentation/realitykit)

The table in the [GodotRealityKit documentation](https://github.com/apple/plugins-for-godot/tree/main/godotrealitykit#visionos) can help you decide which mode to use. And don't worry, you can always change mode during development; in either case, your game is running in the same Godot engine.

Rendering with Godot on visionOS is already included in Godot 4.8 and does not require any addon.

## Choose your input

You can pick the input that best fits your game, on Apple Vision Pro:

### Look, tap, and drag with spatial events

Godot supports spatial events, the standard input method on visionOS: look at an object and pinch or drag. It works great for UI interactions and puzzle games.

<video autoplay loop muted playsinline title="Moving cubes by looking at them and pinching">
  <source src="/storage/app/media/visionos/godot-visionos-spatial-events.mp4" type="video/mp4">
</video>

### PlayStation VR2 Sense controllers

For games that need precise input, buttons, joysticks, and haptics, Godot supports the [PlayStation VR2 Sense Controller](https://www.apple.com/shop/product/hs8h2zm/a/playstation-vr2-sense-controller-charging-station).

<video autoplay loop muted playsinline title="PSVR2 controllers and table tennis rackets">
  <source src="/storage/app/media/visionos/godot-visionos-controllers.mp4" type="video/mp4">
</video>

### Hand tracking

In games that run in a visionOS `ImmersiveSpace`, Godot supports hand tracking for playful and intuitive interactions.

<video autoplay loop muted playsinline title="Virtual hands using hand tracking">
  <source src="/storage/app/media/visionos/godot-visionos-hand-tracking.mp4" type="video/mp4">
</video>

### Gamepads

Apple Vision Pro also supports Bluetooth gamepads, which works great when making XR versions of flatscreen games.

<video autoplay loop muted playsinline title="Game using a gamepad">
  <source src="/storage/app/media/visionos/godot-visionos-gamepad.mp4" type="video/mp4">
</video>

## Get started

- Download [Godot 4.8](https://godotengine.org/download/archive/#4.8) to make immersive games.  
- Read the [Exporting for visionOS](https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_visionos.html#doc-exporting-for-visionos) guide.  
- Download the [GodotRealityKit plugin](https://github.com/apple/plugins-for-godot/tree/main/godotrealitykit) to make games in a volumetric window.  
- Download the [PHASE plugin](https://github.com/apple/plugins-for-godot/tree/main/godotphase) to add native spatial audio on Apple platforms.  
- Open bug reports if you find any issue in [Godot](https://github.com/godotengine/godot/issues) or in [Apple plugins](https://github.com/apple/plugins-for-godot/issues).
