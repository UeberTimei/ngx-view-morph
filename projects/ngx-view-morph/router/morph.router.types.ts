/** Navigation direction used to drive forward/back transition styling. */
export type MorphDirection = 'forward' | 'backward';

/** The part of `ActivatedRouteSnapshot` needed to name a route. */
export interface RouteNode {
  data: Record<string, unknown>;
  firstChild: RouteNode | null;
}

/** Options for {@link provideMorphRouter}. */
export interface MorphRouterOptions {
  /**
   * When true, sets `data-morph-direction="forward|backward"` on the document
   * element during each transition so CSS can animate accordingly.
   */
  directionAware?: boolean;
  /**
   * When true, adds `from-<name>` and `to-<name>` view transition types, using
   * each route's `data.morphRoute`. Browsers without view transition types ignore it.
   */
  navigationTypes?: boolean;
  /** Skip the view transition on the very first (initial) navigation. */
  skipInitialTransition?: boolean;
  /** Called for every route view transition, e.g. to toggle a class while it runs. */
  onTransition?: (transition: ViewTransition) => void;
}
