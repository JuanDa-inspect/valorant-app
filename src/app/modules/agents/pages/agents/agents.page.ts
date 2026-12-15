import { Component } from '@angular/core';
import { AgentsListComponent } from '../../components/agents-list/agents-list.component';
import { AgentSearchComponent } from '../../components/agent-search/agent-search.component';

@Component({
  selector: 'agents-page',
  imports: [AgentsListComponent, AgentSearchComponent],
  templateUrl: './agents.page.html',
})
export class AgentsPage {}
