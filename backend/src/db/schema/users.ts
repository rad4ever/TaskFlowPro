import { pgTable, serial, integer, varchar, text, boolean, timestamp, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { companies } from './companies.js';
import { divisions } from './divisions.js';
import { teams } from './teams.js';

// Users Table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id').references(() => companies.id, { onDelete: 'cascade' }).notNull(),
  divisionId: integer('division_id').references(() => divisions.id),
  teamId: integer('team_id').references(() => teams.id),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  avatarUrl: text('avatar_url'),
  jobTitle: varchar('job_title', { length: 100 }),
  employeeId: varchar('employee_id', { length: 50 }),
  
  // MFA
  mfaEnabled: boolean('mfa_enabled').default(false).notNull(),
  mfaSecret: text('mfa_secret'),
  
  // Settings
  preferences: jsonb('preferences').$type<{
    theme?: 'light' | 'dark';
    language?: string;
    notifications?: Record<string, boolean>;
    timezone?: string;
  }>().default({}),
  
  // Gamification
  points: integer('points').default(0).notNull(),
  level: integer('level').default(1).notNull(),
  badges: jsonb('badges').$type<string[]>().default([]),
  
  // Status
  isActive: boolean('is_active').default(true).notNull(),
  lastLoginAt: timestamp('last_login_at'),
  emailVerifiedAt: timestamp('email_verified_at'),
  
  // Timestamps
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  deletedAt: timestamp('deleted_at'),
});

// Relations
export const usersRelations = relations(users, ({ one }) => ({
  company: one(companies, {
    fields: [users.companyId],
    references: [companies.id],
  }),
  division: one(divisions, {
    fields: [users.divisionId],
    references: [divisions.id],
  }),
  team: one(teams, {
    fields: [users.teamId],
    references: [teams.id],
  }),
}));

// Zod Schemas
export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email(),
  passwordHash: z.string().min(8),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().optional(),
  jobTitle: z.string().max(100).optional(),
  employeeId: z.string().max(50).optional(),
  companyId: z.number().int().positive(),
  divisionId: z.number().int().positive().optional(),
  teamId: z.number().int().positive().optional(),
});

export const selectUserSchema = createSelectSchema(users).omit({
  passwordHash: true,
  mfaSecret: true,
});

export const updateUserSchema = insertUserSchema.partial();

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type SafeUser = Omit<User, 'passwordHash' | 'mfaSecret'>;
