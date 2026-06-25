import { pgTable, serial, timestamp, varchar, text, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// 系统健康检查表（禁止删除）
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 试训预约表
export const trialBookings = pgTable(
  "trial_bookings",
  {
    id: serial().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    age: varchar("age", { length: 20 }).notNull(),
    height: varchar("height", { length: 20 }).notNull(),
    phone: varchar("phone", { length: 20 }),
    status: varchar("status", { length: 20 }).notNull().default('pending'),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("trial_bookings_status_idx").on(table.status),
    index("trial_bookings_created_at_idx").on(table.created_at),
  ]
);

// 比赛报名表
export const competitionRegistrations = pgTable(
  "competition_registrations",
  {
    id: serial().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    note: text("note"),
    status: varchar("status", { length: 20 }).notNull().default('pending'),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("competition_registrations_status_idx").on(table.status),
    index("competition_registrations_created_at_idx").on(table.created_at),
  ]
);