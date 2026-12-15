import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Agent } from '../models/domain/agent.model';
import { ResponseAgent } from '../models/api/response-agents.response';
import { AgentMapper } from '../mappers/agents.mapper';
import { ApiService } from '../../../core/https/services/api.service';
import { ResponseApi } from '../../../core/models/response-api.model';

@Injectable({
  providedIn: 'root',
})
export class AgentsService {
  private readonly http = inject(ApiService);
  private readonly endpoint = 'agents';

  async getAgents(): Promise<ResponseApi<Agent[] | null>> {
    const response = await firstValueFrom(this.http.get<ResponseAgent[]>(this.endpoint));

    if (response.status != 200) {
      return {
        status: response.status,
        message: response.message,
        data: null,
      };
    }

    const data = AgentMapper.toAgentsFromApi(response.data);

    return {
      status: response.status,
      data: data,
    };
  }
}
