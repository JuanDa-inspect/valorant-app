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

  query = model(this.agentsStore.search());
  roleId = model<string>(this.agentsStore.filter());

  constructor(private route: ActivatedRoute) {
    this.route.queryParamMap.subscribe((params) => {
      const name = params.get('nombre') ?? '';

      this.query.update(() => name);
      this.agentsStore.setState({ search: name });
    });
  }

  protected onSearch(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
    this.agentsStore.setState({
      search: (event.target as HTMLInputElement).value,
    });
  }

  protected toggleRole(id: string) {
    this.roleId.update((current) => (current === id ? '' : id));
    this.agentsStore.setState({ filter: this.roleId() ?? '' });
  }
}
