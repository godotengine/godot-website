---
title: "Release candidate: Godot 4.8 RC 2"
excerpt: Race to the finish!
categories: [pre-release]
author: Thaddeus Crews
image: /storage/blog/covers/release-candidate-godot-4-8-rc-2.jpg
image_caption_title: Horse Racing Manager
image_caption_description: A game by Sheep Meadow Road Games
date: 2026-12-04 12:00:00
---

Last Friday saw the release of Godot 4.8's first [Release Candidate](https://en.wikipedia.org/wiki/Software_release_life_cycle#Release_candidate) build. As a reminder: RC builds are when we _believe_ the engine has stabilized and is ready for release, so it's the last chance to report critical regressions before the stable version drops.

In that time, we were able to unearth a handful of critical regressions, thanks to the expanded testing that comes from this stage of development. As such, we've put all of our energy into resolving those blockers, and are excited to present our latest snapshot: Godot 4.8 RC 2.

Please consider [supporting the project financially](#support), if you are able. Godot is maintained by the efforts of volunteers and a small team of paid contributors. Your donations go towards sponsoring their work and ensuring they can dedicate their undivided attention to the needs of the project.

[Jump to the **Downloads** section](#downloads), and give it a spin right now, or continue reading to learn more about improvements in this release. You can also try the [**Web editor**](https://editor.godotengine.org/releases/4.8.rc2/), the [**XR editor**](https://www.meta.com/s/h9JcJGHfg), or the [**Android editor**](https://play.google.com/store/apps/details?id=org.godotengine.editor.v4) for this release. If you are interested in the latter, please request to join [our testing group](https://groups.google.com/g/godot-testers) to get access to pre-release builds.

---

*The cover illustration is from* [**Horse Racing Manager**](https://store.steampowered.com/app/2740170/Horse_Racing_Manager/?curator_clanid=41324400), *a management sim where you turn ambition into legacy by strategically curating horse racing stables, breeding horses, and training future champions. You can buy the game or try the demo on [Steam](https://store.steampowered.com/app/2740170/Horse_Racing_Manager/?curator_clanid=41324400), and follow the developers on [itch.io](https://sheepmeadowroadgames.itch.io/) and [Discord](https://discord.com/invite/VBdvbBEmx3).*

## Highlights

We covered the most important highlights from Godot 4.8 in the [**4.8 beta 1 blog post**](/article/dev-snapshot-godot-4-8-beta-1/), so if you haven't read that one, have a look to be introduced to the main new features added in the 4.8 release.

Especially if you're testing 4.8 for the first time, you'll want to get a condensed overview of what new features you might want to make use of.

This section covers all changes made since the [RC 1 snapshot](/article/release-candidate-godot-4-8-rc-1/), which are largely regression fixes:

- 2D: Add touch input support to CollisionShape2D editor ([GH-125993](https://github.com/godotengine/godot/pull/125993)).
- 2D: Fix issues with the scaling of `CanvasItem` gizmo handles ([GH-125888](https://github.com/godotengine/godot/pull/125888)).
- 3D: Fix 3D editor camera position not being reset in newly-created scenes ([GH-124207](https://github.com/godotengine/godot/pull/124207)).
- 3D: Fix trail stuttering on instancing in running games ([GH-125206](https://github.com/godotengine/godot/pull/125206)).
- Buildsystem: CI: Only install `zstandard` on Python < 3.14 ([GH-125973](https://github.com/godotengine/godot/pull/125973)).
- C#: Avoid calling trampoline methods on legacy classes ([GH-125855](https://github.com/godotengine/godot/pull/125855)).
- C#: Check `_set` return in fallback path ([GH-126021](https://github.com/godotengine/godot/pull/126021)).
- Core: Initialize `PerfettoScriptTracer` variables ([GH-125951](https://github.com/godotengine/godot/pull/125951)).
- **Core: Revert "Variant destructor/clear skip zeroing Object*" ([GH-125986](https://github.com/godotengine/godot/pull/125986)).**
- **Core: Revert PackedScene metadata support ([GH-126014](https://github.com/godotengine/godot/pull/126014)).**
- Documentation: Clarify the behavior of Light3D static bake mode ([GH-126004](https://github.com/godotengine/godot/pull/126004)).
- Documentation: Document `Color(int)` constructor in the class reference ([GH-125995](https://github.com/godotengine/godot/pull/125995)).
- Documentation: Fix broken GLTFNode tutorial link ([GH-125936](https://github.com/godotengine/godot/pull/125936)).
- Documentation: Fix Skeleton3D bone pose position coordinate space description ([GH-124221](https://github.com/godotengine/godot/pull/124221)).
- Editor: Disable sticky tree items by default on Android editor ([GH-126056](https://github.com/godotengine/godot/pull/126056)).
- Editor: Fix project manager top buttons collapsing to the left ([GH-125945](https://github.com/godotengine/godot/pull/125945)).
- Editor: Fix regressions with shortcuts in the Game view ([GH-126041](https://github.com/godotengine/godot/pull/126041)).
- Editor: Make native classes without assigned icons in the "Inherited By" or "Inherits" sections show their base class's icon in the class reference doc ([GH-122430](https://github.com/godotengine/godot/pull/122430)).
- Editor: Only handle remote shortcuts if the Game view is currently selected ([GH-125949](https://github.com/godotengine/godot/pull/125949)).
- Editor: Prevent inspector from duplicating builtin resources in cases it shouldn't ([GH-125882](https://github.com/godotengine/godot/pull/125882)).
- GUI: Fix `LineEdit` not drawing the last character in some cases ([GH-125911](https://github.com/godotengine/godot/pull/125911)).
- **Import: Revert "Fix uninstanced scenes not reloading on reimport" ([GH-126075](https://github.com/godotengine/godot/pull/126075)).**
- Platforms: macOS: Fall back to Metal/Vulkan if other driver failed or missing ([GH-125918](https://github.com/godotengine/godot/pull/125918)).
- Rendering: Expose `RenderingServer.get_video_adapter_*` functions even without `RenderingDevice` ([GH-126018](https://github.com/godotengine/godot/pull/126018)).
- Rendering: Metal: Clear buffer binding caches when a render pipeline switches between argument buffers and direct binding ([GH-125864](https://github.com/godotengine/godot/pull/125864)).
- Thirdparty: R128: Fix uint32_t sum overflow ([GH-125958](https://github.com/godotengine/godot/pull/125958)).
- XR: Clear render region when `Viewport.use_xr` is set to `false` ([GH-126025](https://github.com/godotengine/godot/pull/126025)).

## Changelog

As we've tightened our policy on what kind of changes can be merged in the release candidate stage, there aren't a lot of changes in this snapshot. **19 contributors** submitted **28 fixes** for this release. See our [**interactive changelog**](https://godotengine.github.io/godot-interactive-changelog/#4.8-rc2) for the complete list of changes since [4.8 RC 1](/article/release-candidate-godot-4-8-rc-1/). You can also review [all changes included in 4.8](https://godotengine.github.io/godot-interactive-changelog/#4.8) compared to the previous [4.7 feature release](/releases/4.7/).

This release is built from commit [`5ba7e0ac4`](https://github.com/godotengine/godot/commit/5ba7e0ac415f3c73859c42241a0c4c174f7d29a1).

## Downloads

{% include articles/download_card.html version="4.8" release="rc2" article=page %}

**Standard build** includes support for GDScript and GDExtension.

**.NET build** (marked as `mono`) includes support for C#, as well as GDScript and GDExtension.
- .NET 10.0 or newer is required for this build, changing the minimal supported version from .NET 8 to 10.

{% include articles/prerelease_notice.html %}

## Known issues

During the Release Candidate stage, we focus exclusively on solving showstopping regressions (i.e. something that worked in a previous release is now broken, without a workaround). You can have a look at our current [list of regressions and significant issues](https://github.com/orgs/godotengine/projects/61) which we aim to address before releasing 4.8. This list is dynamic and will be updated if we discover new showstopping issues after more users start testing the RC snapshots.

With every release, we accept that there are going to be various issues which have already been reported but haven't been fixed yet. See the GitHub issue tracker for a complete list of [known bugs](https://github.com/godotengine/godot/issues?q=is%3Aissue+is%3Aopen+label%3Abug).

- The removal of metadata support in packed scenes ([GH-126014](https://github.com/godotengine/godot/pull/126014)) means that any scenes utilizing that feature will need that data removed prior to upgrading to rc2.

## Bug reports

As a tester, we encourage you to [open bug reports](https://github.com/godotengine/godot/issues) if you experience issues with this release. Please check the [existing issues on GitHub](https://github.com/godotengine/godot/issues) first, using the search function with relevant keywords, to ensure that the bug you experience is not already known.

In particular, any change that would cause a regression in your projects is very important to report (e.g. if something that worked fine in previous 4.x releases, but no longer works in this snapshot).

## Support

Godot is a non-profit, open-source game engine developed by hundreds of contributors in their free time, as well as a handful of part and full-time developers hired thanks to [generous donations from the Godot community](https://fund.godotengine.org/). A big thank you to everyone who has contributed [their time](https://github.com/godotengine/godot/blob/master/AUTHORS.md) or [their financial support](https://github.com/godotengine/godot/blob/master/DONORS.md) to the project!

If you'd like to support the project financially and help us secure our future hires, you can do so using the [Godot Development Fund](https://fund.godotengine.org/) platform managed by the [Godot Foundation](https://godot.foundation/). There are also several [alternative ways to donate](/donate) which you may find more suitable.

<a class="btn" href="https://fund.godotengine.org/">Donate now</a>
