import { create } from 'domain';
import {integer, json, pgTable, text, varchar} from 'drizzle-orm/pg-core';
import { Session } from 'inspector/promises';
import {number} from 'motion'
import { report } from 'process';

export const usersTable = pgTable('users', {
   id: integer().primaryKey().generatedAlwaysAsIdentity(),
   name: varchar({length:255}).notNull().unique(),
   email: varchar({length:255}).notNull().unique(),
   Credits:integer()



   

});
export const SessionChatTable=pgTable('sessionChatTable',{
   id: integer().primaryKey().generatedAlwaysAsIdentity(),
   SessionId: varchar().notNull(),
   notes:text(),
   selectedDoctor:json(),
   conversation:json(),
   report:json(),
   
   
   createdBy: varchar().references(() => usersTable.email),
   createdOn:varchar(),


})