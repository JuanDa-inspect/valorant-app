import { Agent } from './agent.model';

export interface AgentsState {
  loading: boolean;
  agents: Agent[];
  search: string;
  filter: string;
  agent: Agent | null;
}
