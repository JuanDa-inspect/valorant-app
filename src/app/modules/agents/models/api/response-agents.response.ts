export interface ResponseAgent {
  uuid: string;
  displayName?: string;
  description?: string;
  displayIcon?: string;
  fullPortrait?: string;
  background?: string;
  role?: Role;
  abilities?: Ability[];
}

interface Role {
  uuid?: string;
  displayName?: string;
  description?: string;
  displayIcon?: string;
}

export interface Ability {
  displayName?: string;
  description?: string;
  displayIcon?: string;
}
