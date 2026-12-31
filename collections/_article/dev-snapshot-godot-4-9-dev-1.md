---
title: "Dev snapshot: Godot 4.9 dev 1"
excerpt: One last gift before the holidays!
categories: [pre-release]
author: Thaddeus Crews
image: /storage/blog/covers/dev-snapshot-godot-4-9-dev-1.jpg
image_caption_title: Barnburners
image_caption_description: A game by In2itiv Gaming
date: 2026-12-23 12:00:00
---

It's been a little over a week since the release of Godot 4.8, and the reception so far has been incredible! Our team has harnessed that energy and pooled it into making sure Godot 4.9 development starts off strong. However, the nature of *when* 4.8 released put a prospective snapshot in a bit of an awkward spot, as many members of our community are already on holiday leave at this time. Even so, we didn't want to leave our community empty-handed, so those of us that've stuck around helped prepare a special gift for the holidays. We hope you all enjoy the first 4.9 development snapshot, and final Godot build of 2026: Godot 4.9 dev 1.

Please consider [supporting the project financially](#support), if you are able. Godot is maintained by the efforts of volunteers and a small team of paid contributors. Your donations go towards sponsoring their work and ensuring they can dedicate their undivided attention to the needs of the project.

[Jump to the **Downloads** section](#downloads), and give it a spin right now, or continue reading to learn more about improvements in this release. You can also try the [**Web editor**](https://editor.godotengine.org/releases/4.9.dev1/), the [**XR editor**](https://www.meta.com/s/3yJ7i8kop), or the [**Android editor**](https://play.google.com/store/apps/details?id=org.godotengine.editor.v4) for this release. If you are interested in the latter, please request to join [our testing group](https://groups.google.com/g/godot-testers) to get access to pre-release builds.

---

*The cover illustration is from* [**Barnburners**](https://store.steampowered.com/app/4842990/Barnburners/?curator_clanid=41324400), *an arcade-style hockey game, where you compete against other players in 5-on-5 bouts, building your franchise along the way. You can buy the game or try the demo for free on [Steam](https://store.steampowered.com/app/4842990/Barnburners/?curator_clanid=41324400), and follow the developers on [itch.io](https://in2itiv-gaming.itch.io/) and [Discord](https://discord.com/invite/hThQZNkhNg).*

## Highlights

### Rendering: Enable separate rendering thread out of the box

New projects will have the [separate rendering thread project setting](https://docs.godotengine.org/en/latest/classes/class_projectsettings.html#class-projectsettings-property-rendering-driver-threads-thread-model) enabled out of the box. Separate thread rendering allows Godot to overlap rendering work from the current frame with other work (physics, scripts, etc.) from the next frame. Enabling separate thread rendering can result in huge performance savings if your game is CPU bound. [Ansraer](https://github.com/Ansraer) enabled it by default for new projects in [GH-126034](https://github.com/godotengine/godot/pull/126034). Existing projects won't be changed automatically, but you can opt in manually using the project setting. 

Separate thread rendering has been available since Godot 3.1, but until now it was relatively unstable. We now consider it stable enough for widespread testing. There are a few known issues with separate thread rendering that are tracked in [GH-126031](https://github.com/godotengine/godot/issues/126031), but we are dedicated to fixing them as soon as possible so that this feature is totally stable for 4.9. If you enable it in your project and notice any frame instability or freezes that you did not have before, please open a bug report and we will aim to fix it promptly. 

### 3D: Add multi-node 3D collision-based snapping

Back in Godot 4.4, [Robert Yevdokimov](https://github.com/ryevdokimov) added [3D collision-based snapping](/article/dev-snapshot-godot-4-4-dev-4/#use-collision-detection-ray-to-reposition-an-object-already-in-the-scene). He did it again in [GH-106794](https://github.com/godotengine/godot/pull/106794), this time with multiple nodes simultaneously.

This is not a drill, see below.

<video autoplay loop muted playsinline title="A showcase of multiple nodes snapping against collision in the 3D scene editor"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/multi-node-snap.webm" type="video/webm"></video>

### GUI: Add substring highlights to `PopupMenu` search

Falling squarely in the "I didn't know how much I needed this" camp of changes, [Mikael Hermansson](https://github.com/mihe) delivers an incredible quality-of-life update to search result popups in [GH-124745](https://github.com/godotengine/godot/pull/124745). Starting now, search results will properly highlight the relevant substring of a search result that triggered their detection in the first place. Given this is a general GUI change, you won't only see improvements from this in the editor; all search menu GUIs will have the ability to take advantage of this new functionality.

| Before                                                                                                                                                                                                                         | After                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| <video autoplay loop muted playsinline title="A showcase of the previous search popup behavior in the editor"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/search-popup-editor-old.webm" type="video/webm"></video> | <video autoplay loop muted playsinline title="A showcase of the improved search popup behavior in the editor"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/search-popup-editor-new.webm" type="video/webm"></video> |
| <video autoplay loop muted playsinline title="A showcase of the previous search popup behavior in a game"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/search-popup-game-old.webm" type="video/webm"></video>       | <video autoplay loop muted playsinline title="A showcase of the improved search popup behavior in a game"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/search-popup-game-new.webm" type="video/webm"></video>       |

### Editor: Allow docking Script and Game at the bottom

The editor in particular has received the lion's share of love this snapshot—as the curated highlights below will demonstrate—so picking a single item to showcase for this snapshot was extremely difficult. In the end, we've decided upon one that plays into the dock changes and improvements that arrived in Godot 4.8: the ability to rearrange Script and Game tabs to the bottom row.

The process of converting these tabs to docks has uncovered several hardcoded pitfalls tightly integrated within the existing editor system, and the act of untangling them is *much* easier said than done. Nonetheless, [Tomasz Chabora](https://github.com/KoBeWi) continued to spearhead this conversion process, delivering the aforementioned improvement with [GH-126200](https://github.com/godotengine/godot/pull/126200).

**Script Tab**

<img src="/storage/blog/dev-snapshot-godot-4-9-dev-1/bottom-dock-script.webp" alt="A showcase of the Script tab positioned on the bottom row"/>

**Game Tab**

<img src="/storage/blog/dev-snapshot-godot-4-9-dev-1/bottom-dock-game.webp" alt="A showcase of the Game tab positioned on the bottom row"/>

### Animation: Implement resizable scrollbar for `AnimationPlayer`

We're rounding off our highlights with new functionality for our animation player: a resizable scrollbar. [Miguel Jin](https://github.com/migboy1), [Chenyang Ying](https://github.com/Chenyang341), and [Malcolm Anderson](https://github.com/Meorge) bring us the `ResizableScrollBar` class in [GH-114289](https://github.com/godotengine/godot/pull/114289), which allows tools like `AnimationPlayer` to adjust the scrollbar *itself* to dynamically resize its paired container.

<video autoplay loop muted playsinline title="A showcase of a resizable scrollbar in `AnimationPlayer`"><source src="/storage/blog/dev-snapshot-godot-4-9-dev-1/resizable-scrollbar.webm" type="video/webm"></video>

### And more!

There are too many exciting changes to list them all here, but here's a curated selection:

- 2D: Optimize `TileMapLayerEditor` ([GH-97091](https://github.com/godotengine/godot/pull/97091)).
- 3D: Make `Camera3D` inspector preview match viewport project settings ([GH-118532](https://github.com/godotengine/godot/pull/118532)).
- Assetlib: Add AI preference setting to the Asset Store ([GH-125409](https://github.com/godotengine/godot/pull/125409)).
- Audio: Fix `AudioStreamSynchronized` pops and clicks when changing the volume of a sync stream ([GH-106979](https://github.com/godotengine/godot/pull/106979)).
- Editor: Add "extend script" option to filesystem dock ([GH-120822](https://github.com/godotengine/godot/pull/120822)).
- Editor: Add icons to CSG abstract classes ([GH-126135](https://github.com/godotengine/godot/pull/126135)).
- Editor: Add icons to some control classes ([GH-126147](https://github.com/godotengine/godot/pull/126147)).
- Editor: Allow dropping raw files as UID ([GH-120017](https://github.com/godotengine/godot/pull/120017)).
- Editor: Allow opening script documentation from script editor ([GH-90354](https://github.com/godotengine/godot/pull/90354)).
- Editor: Always show favorite nodes in root selection ([GH-122329](https://github.com/godotengine/godot/pull/122329)).
- Editor: Change metadata properties to Variant ([GH-113678](https://github.com/godotengine/godot/pull/113678)).
- Editor: Close scene tab when file is removed ([GH-108586](https://github.com/godotengine/godot/pull/108586)).
- Editor: Find exported variables in scenes when renaming symbols ([GH-125479](https://github.com/godotengine/godot/pull/125479)).
- Editor: Make noticeable when two `EditorResourcePicker` have assigned the same resource ([GH-124782](https://github.com/godotengine/godot/pull/124782)).
- Editor: Remove button for switching dock position ([GH-123843](https://github.com/godotengine/godot/pull/123843)).
- Editor: Set default project path where a project was last created ([GH-99790](https://github.com/godotengine/godot/pull/99790)).
- GDScript: LSP: Add support for inline color previews ([GH-122991](https://github.com/godotengine/godot/pull/122991)).
- LibGodot: Reset cached global settings on reinitialization ([GH-123552](https://github.com/godotengine/godot/pull/123552)).
- Shaders: Add menu option to create new material from shader ([GH-117613](https://github.com/godotengine/godot/pull/117613)).

## Changelog

**144 contributors** submitted **329 fixes** for this release. See our [**interactive changelog**](https://godotengine.github.io/godot-interactive-changelog/#4.9-dev1) for the complete list of changes since the [4.8 feature release](/releases/4.8/).

This release is built from commit [`1d0a6fe97`](https://github.com/godotengine/godot/commit/1d0a6fe97e8e19781f4915dafa6f745f795ce73e).

## Downloads

{% include articles/download_card.html version="4.9" release="dev1" article=page %}

**Standard build** includes support for GDScript and GDExtension.

**.NET build** (marked as `mono`) includes support for C#, as well as GDScript and GDExtension.

{% include articles/prerelease_notice.html %}

## Known issues

With every release we accept that there are going to be various issues, which have already been reported but haven't been fixed yet. See the GitHub issue tracker for a complete list of [known bugs](https://github.com/godotengine/godot/issues?q=is%3Aissue+is%3Aopen+label%3Abug).

- There are currently no known issues introduced by this release.

## Bug reports

As a tester, we encourage you to [open bug reports](https://github.com/godotengine/godot/issues) if you experience issues with this release. Please check the [existing issues on GitHub](https://github.com/godotengine/godot/issues) first, using the search function with relevant keywords, to ensure that the bug you experience is not already known.

In particular, any change that would cause a regression in your projects is very important to report (e.g. if something that worked fine in previous 4.x releases, but no longer works in this snapshot).

## Support

Godot is a non-profit, open-source game engine developed by hundreds of contributors in their free time, as well as a handful of part and full-time developers hired thanks to [generous donations from the Godot community](https://fund.godotengine.org/). A big thank you to everyone who has contributed [their time](https://github.com/godotengine/godot/blob/master/AUTHORS.md) or [their financial support](https://github.com/godotengine/godot/blob/master/DONORS.md) to the project!

If you'd like to support the project financially and help us secure our future hires, you can do so using the [Godot Development Fund](https://fund.godotengine.org/) platform managed by the [Godot Foundation](https://godot.foundation/). There are also several [alternative ways to donate](/donate) which you may find more suitable.

<a class="btn" href="https://fund.godotengine.org/">Donate now</a>
