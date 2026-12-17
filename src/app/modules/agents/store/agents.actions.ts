import { inject } from '@angular/core';
import { patchState, withMethods } from '@ngrx/signals';
import { AgentsService } from '../services/agents.service';
import { AgentsState } from '../models/domain/agent-state';

export const withAgentsActions = withMethods((store, agentsService = inject(AgentsService)) => ({
  _setLoading(loading: boolean): void {
    patchState(store, {
      loading: loading,
    });
  },

  setState(state: Partial<AgentsState>): void {
    patchState(store, {
      ...state,
    });
  },

  async loadAgents(): Promise<void> {
    this._setLoading(true);

    const response = await agentsService.getAgents();

    this._setLoading(false);

    if (response.status != 200) {
      // Abrir modal de error

      return;
    }

    this.setState({ agents: response.data! });

    return;
  },

  async loadAgent(id: string): Promise<void> {
    this._setLoading(true);

    const response = await agentsService.getAgentById(id);

    this._setLoading(false);

    if (response.status != 200) {
      // Abrir modal de error

      return;
    }

    this.setState({ agent: response.data! });

    return;
  },
}));
