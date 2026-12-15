import { computed } from '@angular/core';
import { withComputed } from '@ngrx/signals';

export const withAgentsComputed = withComputed(({ agents }) => ({
  totalAgents: computed(() => agents().length),
}));
