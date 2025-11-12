import { pgTable, serial, integer, varchar, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { divisions } from './divisions.js';

// Teams Table
export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  divisionId: integer('division_id').references(() => divisions.id, { onDelete: 'cascade' }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  leadId: integer('lead_id'), // Will be linked to users later
  specialization: varchar('specialization', { length: 100 }), // e.g., "Network", "Security", "Applications"
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const teamsRelations = relations(teams, ({ one }) => ({
  division: one(divisions, {
    fields: [teams.divisionId],
    references: [divisions.id],
  }),
}));

// Zod Schemas
export const insertTeamSchema = createInsertSchema(teams, {
  name: z.string().min(2).max(255),
  description: z.string().optional(),
  divisionId: z.number().int().positive(),
  specialization: z.string().max(100).optional(),
});

export const selectTeamSchema = createSelectSchema(teams);

// Types
export type Team = typeof teams.$inferSelect;
export type InsertTeam = typeof teams.$inferInsert;
