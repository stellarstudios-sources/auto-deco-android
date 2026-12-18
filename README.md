# Auto Deco (Geode mod)

A round button in the level editor opens a popup with every theme, the options, a preview and Apply.
Apply rewrites the open level in place and reloads the editor. No file is imported or exported.
The previous level string is saved to `last-level-backup.txt` in the mod's save folder.

## Layout
- `engine/` the theme engine taken from the HTML app, in parts. `resources/engine.js` is those parts joined in order
  (`cat engine/*.js > resources/engine.js`). Edit the parts, then rebuild the bundle.
- `src/main.cpp` the button, the popup and the editor glue. It runs `engine.js` with QuickJS.

## Build
1. Install the Geode SDK and CLI, set `GEODE_SDK`.
2. `geode build` in this folder.
3. Check `mod.json` (`geode` and `gd` versions) against your install.

## Not built or run yet
This was written without the Geode SDK, so it has never been compiled. Expect small API fixes.
Things to check first: the `Popup<>` base class (newer Geode releases changed it), the QuickJS tag and target name
in `CMakeLists.txt`, `LevelEditorLayer::getLevelString()` returning the plain string, and the button position.
The engine itself was run on its own against a real level with all 75 themes.

## Not in the popup yet
Theme merging, custom colours, presets, the level builder and the block builder.
