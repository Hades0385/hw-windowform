# Asset Provenance, Credits & Technical Manifest

## Provenance & Authorship
- **Shipped Asset**: `public/models/island-kit.glb` (self-contained binary glTF 2.0, `3,721,480` bytes, `43,662` triangles across `23` root template nodes).
- **Original Authorship**: 100% original procedural 3D artwork created specifically for distribution with this game (*為美好的棋局獻上祝福！ / Blessing on This Go World*). Broader licensing terms for the repository and assets are left to the project owner.
- **Editable Sources**:
  - `art/build_kit.py` — assembly, geometric validation, and GLB export entry point
  - `art/buildings.py` — 10 Black (Crimson Magic Clan) and White (Axel Guild) tier templates
  - `art/env_and_hero.py` — floating island, environmental props, `archmage`, `relic_staff`, and optional props
  - `art/mesh_ops.py` — procedural geometry primitives, curved roofs, coherent 3D noise, and linear RGB vertex shading
  - `art/glb_writer.py` — self-contained binary glTF 2.0 serializer
  - `art/validate_glb.mjs` — Three.js `GLTFLoader` + `assets.js` `bakeBuilding` contract validator
- **External Asset Provenance**: None. No external 3D models, textures, fonts, audio, or extracted anime/game media are used or redistributed. No external texture URLs or network resources are referenced.
- **Creation-Time vs. Shipped Dependencies**:
  - *Creation-time only* (not loaded by the browser): Python 3.14 + NumPy (`art/*.py`).
  - *Shipped runtime asset*: Self-contained uncompressed glTF 2.0 binary (`public/models/island-kit.glb`) using standard `POSITION`, `NORMAL`, `COLOR_0` linear vertex colors, and PBR metallic-roughness materials. Loads directly via Three.js `GLTFLoader` without Draco or external decoders.

## Coordinate Convention & Cut-In Anchors
- **Coordinate System**: Right-handed Y-up (`+Y` up, `+Z` forward/front, `+X` right).
- **Local Ground Pivots**: All buildings, props, `archmage`, and `relic_staff` are grounded at `y = 0` centered near `(0, 0, 0)`. `island` has its flat grassy top at `y = 0` with cliff geometry underneath; `cloud` is vertically centered around `y = 0`.
- **`archmage` Close-Up Anchors** (`forward = +Z`, total size `0.638 x 1.228 x 0.708`, `y = 0.000 .. 1.228`):
  - `archmage_body` (boots, tunic, arms): `x = -0.269 .. +0.267`, `y = 0.000 .. 0.787`, `z = -0.185 .. +0.279` (shoulders `y ≈ 0.63`)
  - `archmage_cape` (billowing mantle & clasp): `x = -0.271 .. +0.271`, `y = 0.240 .. 0.670`, `z = -0.360 .. +0.140`
  - `archmage_head` (tapered anime face, layered crimson eyes, bangs & bob hair): `x = -0.140 .. +0.140`, `y = 0.659 .. 0.955`, `z = -0.146 .. +0.119` (face center `y ≈ 0.805`, eye level `y ≈ 0.809`, chin `y ≈ 0.693`, forward face plane `z ≈ +0.110`)
  - `archmage_hat` (tilted wide-brim witch hat): `x = -0.292 .. +0.292`, `y = 0.838 .. 1.157`, `z = -0.304 .. +0.269` (brim tilted backward `-0.14 rad` so eyes remain unobstructed in front/high close-ups)
  - `archmage_staff` + `archmage_orb` (held staff & glowing ruby core): staff `x = +0.184 .. +0.346`, `y = 0.174 .. 1.228`, `z = -0.066 .. +0.324`; orb center `(0.265, 1.145, 0.300)` (`y = 1.091 .. 1.223`)
- **`relic_staff` Cut-In / Strip Relic** (`forward = +Z`, unit scale `0.395 x 1.000 x 0.129`, `y = 0.000 .. 1.000`):
  - Grounded pommel spike at `y = 0.000`; carved hardwood shaft & crimson leather grip `y = 0.105 .. 0.675` (`r ≈ 0.022 .. 0.036`)
  - Bold winged chalice guard & crimson tassels at `y = 0.625 .. 0.775` (width `~0.36` in `X`)
  - Open golden crescent head, tilted rune halo, and faceted glowing ruby core centered at `(0, 0.855, 0)` (width `~0.395` in `X`, thin `0.129` in `Z` so the icon silhouette reads cleanly from `+Z` or tilted diagonally in a slanted strip), apex spire at `y = 1.000`.

## Required Template Nodes (Direct Children of glTF Scene Root)

### Buildings (Black: Crimson Magic Clan / White: Axel Adventurer Guild)
All 10 building templates use opaque non-textured PBR materials (`arch_matte`, `arch_roof`, `arch_metal`, `glow_amber`, `glow_arcane`, `glow_azure`) with baked linear `COLOR_0` shading so `bakeBuilding` in `src/scene/assets.js` merges each building into a single `InstancedMesh` draw call (`scale = 1.0`, fitting within `0.72 x 0.72` footprint and `0.83` height).

| Node Name | Tier | Size `(X, Y, Z)` | Triangles | Description |
| --- | --- | --- | --- | --- |
| `black_house` | 0 (民宅) | `0.490 x 0.443 x 0.495` | 1,304 | Crimson cottage with flared gable roof, dormer rune & chimney |
| `black_shop` | 1 (聚落) | `0.628 x 0.569 x 0.511` | 2,044 | Crimson alchemy atelier with striped awning & crooked turret |
| `black_tower` | 2 (城鎮) | `0.490 x 0.769 x 0.490` | 1,360 | Octagonal magic observatory with stone buttresses & crooked spire |
| `black_keep` | 3 (城市) | `0.673 x 0.748 x 0.546` | 2,116 | Red Demon academy keep with crenellated wall & twin turrets |
| `black_castle` | 4 (主城) | `0.659 x 0.802 x 0.640` | 3,404 | Grand Crimson Citadel with 4 corner spires & arcane keep apex |
| `white_house` | 0 (民宅) | `0.504 x 0.446 x 0.474` | 1,548 | Axel half-timbered cottage with flower boxes & azure gable roof |
| `white_shop` | 1 (聚落) | `0.630 x 0.533 x 0.510` | 2,120 | Axel guild tavern with cross-gable dormer, striped awning & barrels |
| `white_tower` | 2 (城鎮) | `0.510 x 0.780 x 0.510` | 1,460 | Azure watchtower with open timber belfry & suspended golden bell |
| `white_keep` | 3 (城市) | `0.665 x 0.732 x 0.543` | 2,504 | Axel guildhall abbey with cruciform gables, twin turrets & crest |
| `white_castle` | 4 (主城) | `0.659 x 0.812 x 0.640` | 3,812 | Grand Axel Royal Citadel with 4 corner spires & gilded palace keep |

### Environment, Hero & Cut-In Relic Templates

| Node Name | Size `(X, Y, Z)` | Triangles | Notes |
| --- | --- | --- | --- |
| `island` | `12.223 x 4.958 x 12.306` | 2,408 | Flat painterly meadow at `y = 0` covering `[-5.2, +5.2]` + waterfall notch near `(3.35, 0, 5.02)`; terraced cliff, spires & crystals underneath |
| `tree` | `0.827 x 1.029 x 0.696` | 2,120 | Flared roots, branching trunk, layered leafy billows & pastel blossoms |
| `cloud` | `1.615 x 0.592 x 0.719` | 2,240 | Sculpted anime cumulus puff cluster with sky-lavender flat belly |
| `rock` | `0.712 x 0.392 x 0.482` | 880 | Faceted boulder cluster with mossy cushion caps |
| `crystal` | `0.510 x 0.889 x 0.412` | 290 | Rock socket + 5 radiating emissive mana crystal spires |
| `windmill` | `0.711 x 1.120 x 0.553` | 1,800 | Tapered tower + animated child node `windmill_sails` at `(0, 0.68, 0.245)` spinning around local `Z` |
| `fountain` | `0.840 x 0.665 x 0.840` | 1,024 | Octagonal carved stone fountain with glossy turquoise water & column |
| `archmage` | `0.638 x 1.228 x 0.708` | 5,052 | Original Crimson Explosion Archmage (`archmage_body`, `archmage_cape`, `archmage_head`, `archmage_hat`, `archmage_staff`, `archmage_orb`) |
| `relic_staff` | `0.395 x 1.000 x 0.129` | 1,644 | Grounded unit-scale winged-crescent Explosion Relic Staff with faceted ruby core & crimson tassels |

## Optional Extra Named Props (Documented for Renderer Use)

| Node Name | Size `(X, Y, Z)` | Triangles | Intended Use |
| --- | --- | --- | --- |
| `lantern` | `0.315 x 0.652 x 0.191` | 252 | Street lamp post with warm glowing amber lantern |
| `pond` | `0.883 x 0.095 x 0.859` | 1,384 | Stone-rimmed territory pond with lilypads & lotus blossom |
| `cabbage` | `0.740 x 0.317 x 0.431` | 1,856 | Spec §7 *Flying Cabbage* environmental easter egg |
| `frog` | `0.560 x 0.357 x 0.530` | 1,040 | Spec §7 *Giant Frog* environmental easter egg |
