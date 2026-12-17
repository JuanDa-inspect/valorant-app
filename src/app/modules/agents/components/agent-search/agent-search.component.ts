import { ChangeDetectionStrategy, Component, inject, model } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AgentsStore } from '../../store/agents.store';

@Component({
  selector: 'agent-search-component',
  templateUrl: './agent-search.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgentSearchComponent {
  protected agentsStore = inject(AgentsStore);

  query = model<string>('');
  role = model<string>('');

  constructor(private route: ActivatedRoute) {
    this.route.queryParamMap.subscribe((params) => {
      const name = params.get('nombre') ?? '';
      const role = params.get('rol') ?? '';

      this.query.update(() => name);
      this.agentsStore.setState({ search: name });

      this.role.update(() => role);
      this.agentsStore.setState({ filter: role });
    });
  }

  protected onSearch(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
    this.agentsStore.setState({
      search: (event.target as HTMLInputElement).value,
    });
  }

  protected toggleRole(name: string) {
    this.role.update((current) => (current === name ? '' : name));
    this.agentsStore.setState({ filter: this.role() === name ? name : '' });
  }
}
