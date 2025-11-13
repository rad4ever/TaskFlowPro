import { pgTable, serial, varchar, text, timestamp, primaryKey, integer, boolean } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

import { z } from 'zod';
import { users } from './users';
import { companies } from './companies';

// Permissions Table
export const permissions = pgTable('permissions', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull().unique(), // e.g., "requests.create"
  category: varchar('category', { length: 50 }).notNull(), // e.g., "requests", "admin", "reports"
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Roles Table
export const roles = pgTable('roles', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id').references(() => companies.id), // NULL = global role
  name: varchar('name', { length: 100 }).notNull(),
  description: text('description'),
  isSystem: boolean('is_system').default(false).notNull(), // System roles can't be deleted
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Role-Permission Mapping
export const rolePermissions = pgTable('role_permissions', {
  roleId: integer('role_id').references(() => roles.id, { onDelete: 'cascade' }).notNull(),
  permissionId: integer('permission_id').references(() => permissions.id, { onDelete: 'cascade' }).notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.roleId, table.permissionId] }),
}));

// User-Role Assignment
export const userRoles = pgTable('user_roles', {
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  roleId: integer('role_id').references(() => roles.id, { onDelete: 'cascade' }).notNull(),
  scope: varchar('scope', { length: 50 }), // 'company', 'division', 'team', NULL
  scopeId: integer('scope_id'), // ID of company/division/team
  assignedBy: integer('assigned_by').references(() => users.id),
  assignedAt: timestamp('assigned_at').defaultNow().notNull(),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.roleId] }),
}));

// Relations
export const permissionsRelations = relations(permissions, ({ many }) => ({
  rolePermissions: many(rolePermissions),
}));

export const rolesRelations = relations(roles, ({ one, many }) => ({
  company: one(companies, {
    fields: [roles.companyId],
    references: [companies.id],
  }),
  rolePermissions: many(rolePermissions),
  userRoles: many(userRoles),
}));

export const rolePermissionsRelations = relations(rolePermissions, ({ one }) => ({
  role: one(roles, {
    fields: [rolePermissions.roleId],
    references: [roles.id],
  }),
  permission: one(permissions, {
    fields: [rolePermissions.permissionId],
    references: [permissions.id],
  }),
}));

export const userRolesRelations = relations(userRoles, ({ one }) => ({
  user: one(users, {
    fields: [userRoles.userId],
    references: [users.id],
  }),
  role: one(roles, {
    fields: [userRoles.roleId],
    references: [roles.id],
  }),
}));

// Zod Schemas
// export const insertPermissionSchema = createInsertSchema(permissions, {
//   name: z.string().min(3).max(100),
//   category: z.string().min(2).max(50),
//   description: z.string().optional(),
// });
// 
// export const insertRoleSchema = createInsertSchema(roles, {
//   name: z.string().min(2).max(100),
//   description: z.string().optional(),
//   companyId: z.number().int().positive().optional(),
// });
// 
// export const insertUserRoleSchema = createInsertSchema(userRoles, {
//   userId: z.number().int().positive(),
//   roleId: z.number().int().positive(),
//   scope: z.enum(['company', 'division', 'team']).optional(),
//   scopeId: z.number().int().positive().optional(),
// });
// 
// // Types
// export type Permission = typeof permissions.$inferSelect;
// export type Role = typeof roles.$inferSelect;
// export type RolePermission = typeof rolePermissions.$inferSelect;
// export type UserRole = typeof userRoles.$inferSelect;
