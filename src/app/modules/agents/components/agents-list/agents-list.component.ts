import { Component, inject } from '@angular/core';
import { AgentsStore } from '../../store/agents.store';
import { AgentCardComponent } from '../agent-card/agent-card.component';

@Component({
  selector: 'agents-list-component',
  imports: [AgentCardComponent],
  templateUrl: './agents-list.component.html',
})
export class AgentsListComponent {
  protected agentsStore = inject(AgentsStore);

  async ngOnInit() {
    await this.agentsStore.loadAgents();
  }
}
