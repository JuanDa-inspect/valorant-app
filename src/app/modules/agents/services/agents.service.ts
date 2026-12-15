import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { Agent, Role } from '../models/domain/agent.model';
import { ResponseAgent } from '../models/api/response-agents.response';
import { AgentMapper } from '../mappers/agents.mapper';
import { ApiService } from '../../../core/https/services/api.service';
import { ResponseApi } from '../../../core/models/response-api.model';

@Injectable({
  providedIn: 'root',
})
export class AgentsService {
  private readonly http = inject(ApiService);
  private readonly params = { isPlayableCharacter: 'true' };

  async getAgents(): Promise<ResponseApi<Agent[] | null>> {
    const response = await firstValueFrom(this.http.get<ResponseAgent[]>('agents', this.params));

    if (response.status != 200) {
      return {
        status: response.status,
        message: response.message,
        data: null,
      };
    }

    const agents = AgentMapper.toAgentsFromApi(response.data);

    return {
      status: response.status,
      data: agents,
    };
  }

  async getAgentById(id: string): Promise<ResponseApi<Agent | null>> {
    const response = await firstValueFrom(
      this.http.get<ResponseAgent>(`agents/${id}`, this.params),
    );

    if (response.status != 200) {
      return {
        status: response.status,
        message: response.message,
        data: null,
      };
    }

    const agents = AgentMapper.toAgentFromApi(response.data);

    return {
      status: response.status,
      data: agents,
    };
  }
}
