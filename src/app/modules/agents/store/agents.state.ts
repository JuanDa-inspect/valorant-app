import { AgentsState } from '../models/domain/agent-state';

export const initialState: AgentsState = {
  loading: false,
  agents: [],
  search: '',
  filter: '',
  agent: null,
};
