import { Component, inject, input } from '@angular/core';
import { AgentsStore } from '../../store/agents.store';

@Component({
  selector: 'agent-image-component',
  styleUrl: './agent-image.component.css',
  templateUrl: './agent-image.component.html',
})
export class AgentImageComponent {
  protected agentsStore = inject(AgentsStore);

  background = input.required<string>();
  image = input.required<string>();
  name = input.required<string>();
  role = input.required<string>();
}
