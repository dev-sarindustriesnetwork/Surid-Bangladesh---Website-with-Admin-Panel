export interface ProgramItem {
  id: number;
  title: string;
  slug: string;
  summary: string | null;
  content: string | null;
  status: string;
  featured: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProjectItem {
  id: number;
  programId?: number | null;
  title: string;
  slug: string;
  summary: string | null;
  content?: string | null;
  location: string | null;
  status: string;
  startDate?: Date | null;
  endDate?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CampaignItem {
  id?: number;
  projectId?: number | null;
  title: string;
  slug: string;
  summary: string | null;
  goal: string;
  raised: string;
  currency: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PostItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string | null;
  category?: string | null;
  status: string;
  publishedAt?: Date | null;
  featured?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ImpactMetricItem {
  id?: number;
  label: string;
  value: string;
  unit?: string | null;
  period?: string | null;
  source?: string | null;
  verified: boolean;
  createdAt?: Date;
}

export interface ContactSubmissionItem {
  id: number;
  name: string;
  email: string;
  organization?: string | null;
  type?: string | null;
  message: string;
  status: string;
  createdAt: Date;
}

export interface DonationItem {
  id: number;
  campaignId?: number | null;
  donationReference: string | null;
  donorName: string | null;
  donorEmail: string | null;
  donorPhone: string | null;
  amount: string;
  currency: string;
  paymentMethod: string | null;
  paymentChannel?: string | null;
  transactionRef?: string | null;
  transactionId: string | null;
  senderAccount: string | null;
  proofFile?: string | null;
  status: string;
  verifiedBy?: number | null;
  verifiedAt?: Date | null;
  receiptNumber: string | null;
  receiptIssuedAt?: Date | null;
  rejectionReason?: string | null;
  adminNotes?: string | null;
  createdAt: Date;
}

export interface PaymentSettingItem {
  id: number;
  method: string;
  enabled: boolean;
  accountName?: string | null;
  accountNumber?: string | null;
  bankName?: string | null;
  branchName?: string | null;
  routingNumber?: string | null;
  instructions?: string | null;
  updatedAt: Date;
}
