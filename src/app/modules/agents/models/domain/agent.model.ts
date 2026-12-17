export interface Agent {
  id: string;
  name: string;
  description: string;
  avatar: string;
  image: string;
  background: string;
  role: Role;
  abilities: Ability[];
}

export interface Role {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Ability {
  name: string;
  description: string;
  icon: string;
}
