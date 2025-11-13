// Export all schemas and relations
export * from './companies';
export * from './divisions';
export * from './teams';
export * from './users';
export * from './permissions';

// Re-export for convenience
import { companies } from './companies';
import { divisions, divisionsRelations } from './divisions';
import { teams, teamsRelations } from './teams';
import { users, usersRelations } from './users';
import {
  permissions,
  roles,
  rolePermissions,
  userRoles,
  permissionsRelations,
  rolesRelations,
  rolePermissionsRelations,
  userRolesRelations,
} from './permissions';

export const schema = {
  // Tables
  companies,
  divisions,
  teams,
  users,
  permissions,
  roles,
  rolePermissions,
  userRoles,
  
  // Relations
  divisionsRelations,
  teamsRelations,
  usersRelations,
  permissionsRelations,
  rolesRelations,
  rolePermissionsRelations,
  userRolesRelations,
};
