import { uniqueBy } from '../../shared/helpers/uniqueBy';
import { Ability as AbilityApi, ResponseAgent } from '../models/api/response-agents.response';
import { Ability, Agent, Role } from '../models/domain/agent.model';

export class AgentMapper {
  static toAgentsFromApi(dto?: ResponseAgent[]): Agent[] {
    return (
      dto?.map((agent) => ({
        id: agent.uuid || '',
        name: agent?.displayName || '',
        description: agent?.description || '',
        avatar: agent?.displayIcon || '',
        image: agent?.fullPortrait || '',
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
