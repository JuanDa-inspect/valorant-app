import { Component, input } from '@angular/core';

@Component({
  selector: 'agent-card-component',
  templateUrl: './agent-card.component.html',
})
export class AgentCardComponent {
  id = input.required<string>();
  name = input.required<string>();
  avatar = input.required<string>();
}
