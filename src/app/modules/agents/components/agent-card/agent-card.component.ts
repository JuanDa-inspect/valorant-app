import { Component, input } from '@angular/core';

@Component({
  selector: 'agent-card-component',
  templateUrl: './agent-card.component.html',
})
export class AgentCardComponent {
  name = input.required<string>(); // obligatoria
}
