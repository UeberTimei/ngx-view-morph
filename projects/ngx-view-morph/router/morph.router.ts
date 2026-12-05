import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { ViewTransitionsFeature, withViewTransitions } from '@angular/router';

import { morphDirection, navigationTypes } from './morph.router.helpers';
import { animateMorphWindows } from './morph.router.window';
import { MorphDirection, MorphRouterOptions } from './morph.router.types';

export type { MorphDirection, MorphRouterOptions };

/**
 * Router feature that enables morph view transitions on page navigations.
 * Pass it as a feature to `provideRouter`.
 *
 * @example
 * ```ts
 * provideRouter(routes, provideMorphRouter({ directionAware: true }))
 * ```
 */
export function provideMorphRouter(options: MorphRouterOptions = {}): ViewTransitionsFeature {
  return withViewTransitions({
    skipInitialTransition: options.skipInitialTransition ?? true,
    onViewTransitionCreated: ({ transition, from, to }) => {
      animateMorphWindows(transition);
      if (options.navigationTypes) {
        // Absent in browsers without view transition types.
        const { types } = transition as ViewTransition & { types?: Pick<Set<string>, 'add'> };
        navigationTypes(from, to).forEach((type) => types?.add(type));
      }
      options.onTransition?.(transition);
      if (!options.directionAware) {
        return;
      }
      const direction = morphDirection(from.url.join('/'), to.url.join('/'));
      const root = inject(DOCUMENT).documentElement;
      root.dataset['morphDirection'] = direction;

      void transition.finished.finally(() => {
        delete root.dataset['morphDirection'];
      });
    },
  });
}
