// Export all schemas and relations
export * from './companies.js';
export * from './divisions.js';
export * from './teams.js';
export * from './users.js';
export * from './permissions.js';

// Re-export for convenience
import { companies } from './companies.js';
import { divisions, divisionsRelations } from './divisions.js';
import { teams, teamsRelations } from './teams.js';
import { users, usersRelations } from './users.js';
import {
  permissions,
  roles,
  rolePermissions,
  userRoles,
  permissionsRelations,
  rolesRelations,
  rolePermissionsRelations,
  userRolesRelations,
} from './permissions.js';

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
