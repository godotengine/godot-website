---
title: "Release candidate: Godot 4.8 RC 3"
excerpt: All critical regressions resolved; the end is in sight!
categories: [pre-release]
author: Thaddeus Crews
image: /storage/blog/covers/release-candidate-godot-4-8-rc-3.jpg
image_caption_title: "BloodRush: Undying Wish"
image_caption_description: A game by Lightmancer Studios
date: 2026-12-08 12:00:00
---

To everyone who participated in the Godot 4.8 [release candidate](https://en.wikipedia.org/wiki/Software_release_life_cycle#Release_candidate) stages: thank you! We avoided overlooking a handful of critical regressions due to the amount of testing those builds received. While we're confident in the state of the engine as it currently stands, we're providing one final snapshot to ensure everything is in place leading up to the imminent stable release.

Please consider [supporting the project financially](#support), if you are able. Godot is maintained by the efforts of volunteers and a small team of paid contributors. Your donations go towards sponsoring their work and ensuring they can dedicate their undivided attention to the needs of the project.

[Jump to the **Downloads** section](#downloads), and give it a spin right now, or continue reading to learn more about improvements in this release. You can also try the [**Web editor**](https://editor.godotengine.org/releases/4.8.rc3/), the [**XR editor**](https://www.meta.com/s/h9JcJGHfg), or the [**Android editor**](https://play.google.com/store/apps/details?id=org.godotengine.editor.v4) for this release. If you are interested in the latter, please request to join [our testing group](https://groups.google.com/g/godot-testers) to get access to pre-release builds.

---

*The cover illustration is from* [**BloodRush: Undying Wish**](https://store.steampowered.com/app/2471390/BloodRush_Undying_Wish/?curator_clanid=41324400), *a hack 'n' slash roguelike where you dash, shoot, and strike your enemies like an improvised dance in a gothic, undying world. You can buy the game or try the demo on [Steam](https://store.steampowered.com/app/2471390/BloodRush_Undying_Wish/?curator_clanid=41324400), and follow the developers on [Bluesky](https://web-cdn.bsky.app/profile/lightmancerstudios.bsky.social), [itch.io](https://lightmancerstudios.itch.io/), and [Discord](https://discord.com/invite/VdEb7wWq3V).*

## Highlights

We covered the most important highlights from Godot 4.8 in the [**4.8 beta 1 blog post**](/article/dev-snapshot-godot-4-8-beta-1/), so if you haven't read that one, have a look to be introduced to the main new features added in the 4.8 release.

Especially if you're testing 4.8 for the first time, you'll want to get a condensed overview of what new features you might want to make use of.

This section covers all changes made since the [RC 2 snapshot](/article/release-candidate-godot-4-8-rc-2/), which are largely regression fixes:

- GDScript: Detach orphaned lambdas when their script is destroyed ([GH-126173](https://github.com/godotengine/godot/pull/126173)).
- GUI: macOS: Round window size up to the nearest DPI pixel ([GH-126181](https://github.com/godotengine/godot/pull/126181)).
- GUI: ScrollContainer: Allow dragging with emulated touch ([GH-126179](https://github.com/godotengine/godot/pull/126179)).
- Import: Fix category creation on import for `MeshLibrary` being inverted ([GH-126133](https://github.com/godotengine/godot/pull/126133)).
- Platforms: Android: Fix crashing regression when running a project receiving keyboard input ([GH-126217](https://github.com/godotengine/godot/pull/126217)).
- Platforms: Windows: Guard `renderer_compositor_rd.h` include with `RD_ENABLED` ([GH-126049](https://github.com/godotengine/godot/pull/126049)).
- Rendering: Fix `StreamedTexture2D` getting freed during a reload operation ([GH-126175](https://github.com/godotengine/godot/pull/126175)).
- Rendering: Fix shaders not getting recompiled when the cache fails to load ([GH-126086](https://github.com/godotengine/godot/pull/126086)).
- Rendering: Metal: Surface should take ownership of the layer ([GH-126137](https://github.com/godotengine/godot/pull/126137)).

## Changelog

As we've tightened our policy on what kind of changes can be merged in the release candidate stage, there aren't a lot of changes in this snapshot. **8 contributors** submitted **9 fixes** for this release. See our [**interactive changelog**](https://godotengine.github.io/godot-interactive-changelog/#4.8-rc3) for the complete list of changes since [4.8 RC 2](/article/release-candidate-godot-4-8-rc-2/). You can also review [all changes included in 4.8](https://godotengine.github.io/godot-interactive-changelog/#4.8) compared to the previous [4.7 feature release](/releases/4.7/).

This release is built from commit [`3977c58c2`](https://github.com/godotengine/godot/commit/3977c58c202fc13f62a41b0899656714d87844d7).

## Downloads

{% include articles/download_card.html version="4.8" release="rc3" article=page %}

**Standard build** includes support for GDScript and GDExtension.

**.NET build** (marked as `mono`) includes support for C#, as well as GDScript and GDExtension.
- .NET 10.0 or newer is required for this build, changing the minimal supported version from .NET 8 to 10.

{% include articles/prerelease_notice.html %}

## Known issues

During the Release Candidate stage, we focus exclusively on solving showstopping regressions (i.e. something that worked in a previous release is now broken, without a workaround). You can have a look at our current [list of regressions and significant issues](https://github.com/orgs/godotengine/projects/61) which we aim to address before releasing 4.8. This list is dynamic and will be updated if we discover new showstopping issues after more users start testing the RC snapshots.

With every release, we accept that there are going to be various issues which have already been reported but haven't been fixed yet. See the GitHub issue tracker for a complete list of [known bugs](https://github.com/godotengine/godot/issues?q=is%3Aissue+is%3Aopen+label%3Abug).

## Bug reports

As a tester, we encourage you to [open bug reports](https://github.com/godotengine/godot/issues) if you experience issues with this release. Please check the [existing issues on GitHub](https://github.com/godotengine/godot/issues) first, using the search function with relevant keywords, to ensure that the bug you experience is not already known.

In particular, any change that would cause a regression in your projects is very important to report (e.g. if something that worked fine in previous 4.x releases, but no longer works in this snapshot).

## Support

Godot is a non-profit, open-source game engine developed by hundreds of contributors in their free time, as well as a handful of part and full-time developers hired thanks to [generous donations from the Godot community](https://fund.godotengine.org/). A big thank you to everyone who has contributed [their time](https://github.com/godotengine/godot/blob/master/AUTHORS.md) or [their financial support](https://github.com/godotengine/godot/blob/master/DONORS.md) to the project!

If you'd like to support the project financially and help us secure our future hires, you can do so using the [Godot Development Fund](https://fund.godotengine.org/) platform managed by the [Godot Foundation](https://godot.foundation/). There are also several [alternative ways to donate](/donate) which you may find more suitable.

<a class="btn" href="https://fund.godotengine.org/">Donate now</a>
