import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'agent-card-component',
  templateUrl: './agent-card.component.html',
})
export class AgentCardComponent {
  private router = inject(Router);

  id = input.required<string>();
  name = input.required<string>();
  avatar = input.required<string>();

  protected goDetail() {
    this.router.navigate(['/agentes', this.id()]);
  }
}
