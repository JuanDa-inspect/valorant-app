import { computed } from '@angular/core';
import { withComputed } from '@ngrx/signals';
import { Agent, Role } from '../models/domain/agent.model';
import { uniqueBy } from '../../shared/helpers/uniqueBy';

export const withAgentsComputed = withComputed(({ agents, search, filter }) => ({
  agentsFiltered: computed<Agent[]>(() => {
    let newAgents: Agent[] = agents();

    if (filter().trim().length > 0) {
      newAgents = newAgents.filter(
        (agent: Agent) => agent.role.name.toLowerCase() === filter().toLowerCase(),
      );
    }

    if (search().trim().length > 0) {
      newAgents = newAgents.filter((agent: Agent) =>
        agent.name.toLowerCase().startsWith(search().toLowerCase()),
      );
    }

    return newAgents;
  }),

  roles: computed<Role[]>(() => {
    const roles = agents().map((agent: Agent) => ({
      id: agent.role.id,
      name: agent.role.name,
      description: agent.role.description,
      icon: agent.role.icon,
    }));

    return uniqueBy(roles, (rol) => rol.id);
  }),
}));
