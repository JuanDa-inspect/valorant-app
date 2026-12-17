import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AgentsStore } from '../../store/agents.store';
import { AgentImageComponent } from '../../components/agent-image/agent-image.component';
import { AgentInformationComponent } from '../../components/agent-information/agent-information.component';

@Component({
  selector: 'agents-details-page',
  imports: [AgentImageComponent, AgentInformationComponent],
  templateUrl: './agent-details.page.html',
})
export class AgentDetailsPage {
  protected agentsStore = inject(AgentsStore);

  id = signal<string>('');

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const paramId = params.get('id') ?? '';

      this.id.update(() => paramId);

      if (this.agentsStore.agents().length === 0) return;

      const agent = this.agentsStore.agents().find((agent) => agent.id === paramId);

      this.agentsStore.setState({ agent: agent });
    });
  }

  async ngOnInit() {
    if (this.agentsStore.agents().length > 0) return;

    await this.agentsStore.loadAgent(this.id());
  }
}
