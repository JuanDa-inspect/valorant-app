import { Routes } from '@angular/router';
import { AgentsPage } from '../pages/agents/agents.page';
import { AgentDetailsPage } from '../pages/agent-details/agent-details.page';

// app.routes.ts
export const routes: Routes = [
  { path: '', component: AgentsPage },
  { path: ':id', component: AgentDetailsPage },
];
