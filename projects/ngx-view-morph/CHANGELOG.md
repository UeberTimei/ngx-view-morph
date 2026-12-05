# ngx-view-morph

## 1.0.1

### New features

- **`morphWindow` for photos cropped differently on two screens.** Put it on the whole, uncropped photo, and with `provideMorphRouter` the photo morphs as one picture between the two frames instead of crossfading between two crops.
- **`onTransition` router option.** `provideMorphRouter` now hands you every route view transition, so you can toggle a class while it runs or control the animation yourself.
- **Navigation types.** With `navigationTypes: true`, each route transition gets `from-<name>` and `to-<name>` view transition types, taken from the route's `data.morphRoute`. CSS can then style the way in and the way back differently. Browsers without view transition types ignore the option.

### Known issues

- `directionAware` always reports `forward`, so styles for `data-morph-direction="backward"` never apply.
