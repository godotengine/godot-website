---
category: rendering
rank: 1
state: "active"
anchor: "significantly-improve-post-processing-effects"
title: "Significantly improve post processing effects and add common effects"
description: |
  Some post-processing effects are currently a weak spot in Godot’s renderer. The performance and quality are both worse than we would like. We want to overhaul or replace most of our post processing effects in order to achieve both better performance and higher quality.
details:
  - type: proposals
    content: |
      - [Add support for motion blur #2933](https://github.com/godotengine/godot-proposals/issues/2933)
      - [Port community motion blur addon #12258](https://github.com/godotengine/godot-proposals/issues/12258)
  - type: prs
    content: |
      - [Overhaul screen-space reflections #111210](https://github.com/godotengine/godot/pull/111210)
      - [Add screen space contact shadows for directional lights #118045](https://github.com/godotengine/godot/pull/118045)
      - [Implement motion blur feature based on the community plugin #115027](https://github.com/godotengine/godot/pull/115027)
---
