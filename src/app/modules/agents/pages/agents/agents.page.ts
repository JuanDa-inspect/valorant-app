import { Component, inject } from '@angular/core';
import { AgentsListComponent } from '../../components/agents-list/agents-list.component';
import { AgentSearchComponent } from '../../components/agent-search/agent-search.component';
import { AgentsStore } from '../../store/agents.store';

@Component({
  selector: 'agents-page',
  imports: [AgentsListComponent, AgentSearchComponent],
  templateUrl: './agents.page.html',
})
export class AgentsPage {
  protected agentsStore = inject(AgentsStore);

  async ngOnInit() {
    await this.agentsStore.loadAgents();
  }
}
