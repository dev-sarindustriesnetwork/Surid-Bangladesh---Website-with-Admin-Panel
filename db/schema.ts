import {
  mysqlTable,
  int,
  varchar,
  text,
  timestamp,
  boolean,
  decimal,
  json,
  index,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 160 }),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 40 }).notNull().default("VIEWER"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteSettings = mysqlTable("site_settings", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 120 }).notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const programs = mysqlTable("programs", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  summary: text("summary"),
  content: text("content"),
  status: varchar("status", { length: 30 }).notNull().default("DRAFT"),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  statusIdx: index("programs_status_idx").on(table.status),
}));

export const projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  programId: int("program_id"),
  title: varchar("title", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  summary: text("summary"),
  content: text("content"),
  location: varchar("location", { length: 180 }),
  status: varchar("status", { length: 30 }).notNull().default("DRAFT"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  programIdx: index("projects_program_idx").on(table.programId),
  statusIdx: index("projects_status_idx").on(table.status),
}));

export const campaigns = mysqlTable("campaigns", {
  id: int("id").autoincrement().primaryKey(),
  projectId: int("project_id"),
  title: varchar("title", { length: 180 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  summary: text("summary"),
  goal: decimal("goal", { precision: 14, scale: 2 }).notNull().default("0"),
  raised: decimal("raised", { precision: 14, scale: 2 }).notNull().default("0"),
  currency: varchar("currency", { length: 8 }).notNull().default("BDT"),
  status: varchar("status", { length: 30 }).notNull().default("DRAFT"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  projectIdx: index("campaigns_project_idx").on(table.projectId),
  statusIdx: index("campaigns_status_idx").on(table.status),
}));

export const posts = mysqlTable("posts", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 220 }).notNull(),
  slug: varchar("slug", { length: 240 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content"),
  category: varchar("category", { length: 100 }),
  status: varchar("status", { length: 30 }).notNull().default("DRAFT"),
  publishedAt: timestamp("published_at"),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  statusPublishedIdx: index("posts_status_published_idx").on(table.status, table.publishedAt),
}));

export const impactMetrics = mysqlTable("impact_metrics", {
  id: int("id").autoincrement().primaryKey(),
  label: varchar("label", { length: 160 }).notNull(),
  value: varchar("value", { length: 80 }).notNull(),
  unit: varchar("unit", { length: 40 }),
  period: varchar("period", { length: 80 }),
  source: varchar("source", { length: 255 }),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contactSubmissions = mysqlTable("contact_submissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  organization: varchar("organization", { length: 180 }),
  type: varchar("type", { length: 80 }),
  message: text("message").notNull(),
  status: varchar("status", { length: 30 }).notNull().default("NEW"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  statusIdx: index("contact_status_idx").on(table.status),
}));

export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  status: varchar("status", { length: 30 }).notNull().default("SUBSCRIBED"),
  consentAt: timestamp("consent_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const donations = mysqlTable("donations", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaign_id"),
  donationReference: varchar("donation_reference", { length: 80 }),
  donorName: varchar("donor_name", { length: 160 }),
  donorEmail: varchar("donor_email", { length: 255 }),
  donorPhone: varchar("donor_phone", { length: 50 }),
  amount: decimal("amount", { precision: 14, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 8 }).notNull().default("BDT"),
  paymentMethod: varchar("payment_method", { length: 50 }),
  paymentChannel: varchar("payment_channel", { length: 30 }),
  transactionRef: varchar("transaction_ref", { length: 160 }),
  transactionId: varchar("transaction_id", { length: 190 }),
  senderAccount: varchar("sender_account", { length: 80 }),
  proofFile: varchar("proof_file", { length: 500 }),
  status: varchar("status", { length: 40 }).notNull().default("PENDING_PAYMENT"),
  verifiedBy: int("verified_by"),
  verifiedAt: timestamp("verified_at"),
  receiptNumber: varchar("receipt_number", { length: 80 }),
  receiptIssuedAt: timestamp("receipt_issued_at"),
  rejectionReason: text("rejection_reason"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  campaignIdx: index("donations_campaign_idx").on(table.campaignId),
  statusIdx: index("donations_status_idx").on(table.status),
}));

export const auditLogs = mysqlTable("audit_logs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id"),
  action: varchar("action", { length: 120 }).notNull(),
  entity: varchar("entity", { length: 80 }),
  entityId: varchar("entity_id", { length: 80 }),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdx: index("audit_user_idx").on(table.userId),
  createdIdx: index("audit_created_idx").on(table.createdAt),
}));


export const paymentAuditLogs = mysqlTable("payment_audit_logs", {
  id: int("id").primaryKey().autoincrement(),
  donationId: int("donation_id").notNull(),
  action: varchar("action", { length: 80 }).notNull(),
  previousStatus: varchar("previous_status", { length: 40 }),
  newStatus: varchar("new_status", { length: 40 }),
  previousAmount: decimal("previous_amount", { precision: 12, scale: 2 }),
  newAmount: decimal("new_amount", { precision: 12, scale: 2 }),
  performedBy: int("performed_by"),
  ipAddress: varchar("ip_address", { length: 64 }),
  notes: text("notes"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const paymentTransactions = mysqlTable("payment_transactions", {
  id: int("id").primaryKey().autoincrement(),
  donationId: int("donation_id").notNull(),
  provider: varchar("provider", { length: 50 }).notNull(),
  method: varchar("method", { length: 50 }).notNull(),
  channel: varchar("channel", { length: 30 }).notNull(),
  providerTransactionId: varchar("provider_transaction_id", { length: 190 }),
  providerSessionId: varchar("provider_session_id", { length: 190 }),
  requestedAmount: decimal("requested_amount", { precision: 12, scale: 2 }).notNull(),
  paidAmount: decimal("paid_amount", { precision: 12, scale: 2 }),
  currency: varchar("currency", { length: 10 }).default("BDT").notNull(),
  status: varchar("status", { length: 40 }).notNull(),
  requestPayload: json("request_payload"),
  responsePayload: json("response_payload"),
  initiatedAt: timestamp("initiated_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const paymentSettings = mysqlTable("payment_settings", {
  id: int("id").primaryKey().autoincrement(),
  method: varchar("method", { length: 50 }).notNull().unique(),
  enabled: boolean("enabled").default(false).notNull(),
  accountName: varchar("account_name", { length: 190 }),
  accountNumber: varchar("account_number", { length: 80 }),
  bankName: varchar("bank_name", { length: 190 }),
  branchName: varchar("branch_name", { length: 190 }),
  routingNumber: varchar("routing_number", { length: 80 }),
  instructions: text("instructions"),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});
