import { pgTable, serial, integer, varchar, text, boolean, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { companies } from './companies.js';

// Divisions/Departments Table
export const divisions = pgTable('divisions', {
  id: serial('id').primaryKey(),
  companyId: integer('company_id').references(() => companies.id, { onDelete: 'cascade' }).notNull(),
  parentId: integer('parent_id').references((): any => divisions.id),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  managerId: integer('manager_id'), // Will be linked to users later
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  deletedAt: timestamp('deleted_at'),
});

// Relations
export const divisionsRelations = relations(divisions, ({ one, many }) => ({
  company: one(companies, {
    fields: [divisions.companyId],
    references: [companies.id],
  }),
  parent: one(divisions, {
    fields: [divisions.parentId],
    references: [divisions.id],
    relationName: 'division_parent',
  }),
  children: many(divisions, {
    relationName: 'division_parent',
  }),
}));

// Zod Schemas
export const insertDivisionSchema = createInsertSchema(divisions, {
  name: z.string().min(2).max(255),
  description: z.string().optional(),
  companyId: z.number().int().positive(),
  parentId: z.number().int().positive().optional(),
});

export const selectDivisionSchema = createSelectSchema(divisions);

// Types
export type Division = typeof divisions.$inferSelect;
export type InsertDivision = typeof divisions.$inferInsert;
