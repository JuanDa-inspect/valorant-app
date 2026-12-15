import { signalStore, withState } from '@ngrx/signals';

import { initialState } from './agents.state';
import { withAgentsComputed } from './agents.computed';
import { withAgentsActions } from './agents.actions';

export const AgentsStore = signalStore(
  { providedIn: 'root' },

  withState(initialState),
  withAgentsComputed,
  withAgentsActions,
);
