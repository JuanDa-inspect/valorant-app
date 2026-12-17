import { Component, input } from '@angular/core';
import { Ability, Role } from '../../models/domain/agent.model';

@Component({
  selector: 'agent-information-component',
  styleUrl: './agent-information.component.css',
  templateUrl: './agent-information.component.html',
})
export class AgentInformationComponent {
  name = input.required<string>();
  description = input.required<string>();
  abilities = input.required<Ability[]>();
  role = input.required<Role>();
}
