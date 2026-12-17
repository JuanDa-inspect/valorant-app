import { inject } from '@angular/core';
import { Router, ViewTransitionInfo } from '@angular/router';

export function handlepageTransition({ transition }: ViewTransitionInfo) {
  const router = inject(Router);
  const navigation = router.currentNavigation();

  const url = navigation?.finalUrl?.toString() ?? '';

  console.log(url);

  if (url.startsWith('/agentes/')) {
    transition.types.add('agents');
  }
}
