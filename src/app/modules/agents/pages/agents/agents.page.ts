import { Component } from '@angular/core';
import { AgentsListComponent } from '../../components/agents-list/agents-list.component';

@Component({
  selector: 'agents-page',
  imports: [AgentsListComponent],
  templateUrl: './agents.page.html',
})
export class AgentsPage {}
