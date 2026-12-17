import { Ability as AbilityApi, ResponseAgent } from '../models/api/response-agents.response';
import { Ability, Agent } from '../models/domain/agent.model';

export class AgentMapper {
  static toAgentsFromApi(dto?: ResponseAgent[]): Agent[] {
    return (
      dto?.map((agent) => ({
        id: agent?.uuid || '',
        name: agent?.displayName || '',
        description: agent?.description || '',
        avatar: agent?.displayIcon || '',
        image: agent?.fullPortrait || '',
        background: agent?.background || '',
        role: {
          id: agent?.role?.uuid || '',
          name: agent?.role?.displayName || '',
          description: agent?.role?.description || '',
          icon: agent?.role?.displayIcon || '',
        },
        abilities: mapAbilitiesFromApi(agent.abilities),
      })) ?? []
    );
  }

  static toAgentFromApi(dto?: ResponseAgent): Agent {
    return {
      id: dto?.uuid || '',
      name: dto?.displayName || '',
      description: dto?.description || '',
      avatar: dto?.displayIcon || '',
      image: dto?.fullPortrait || '',
      background: dto?.background || '',
      role: {
        id: dto?.role?.uuid || '',
        name: dto?.role?.displayName || '',
        description: dto?.role?.description || '',
        icon: dto?.role?.displayIcon || '',
      },
      abilities: mapAbilitiesFromApi(dto?.abilities),
    };
  }
}

function mapAbilitiesFromApi(dto?: AbilityApi[]): Ability[] {
  return (
    dto?.map((ability) => ({
      name: ability?.displayName || '',
      description: ability?.description || '',
      icon: ability?.displayIcon || '',
    })) ?? []
  );
}
