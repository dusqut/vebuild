import type {
  LeadStatus,
  PreferredContactMethod,
  ServiceDivisionId,
} from '../config/enquiry';

export interface LeadRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  serviceDivision: ServiceDivisionId;
  specificPackage: string | null;
  budgetRange: string;
  projectDescription: string;
  preferredContactMethod: PreferredContactMethod;
  sourcePage: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  status: LeadStatus;
  internalNotes: string;
  followUpDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeadInput {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  serviceDivision: ServiceDivisionId;
  specificPackage?: string | null;
  budgetRange: string;
  projectDescription: string;
  preferredContactMethod: PreferredContactMethod;
  sourcePage: string;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
}

export interface UpdateLeadInput {
  status?: LeadStatus;
  internalNotes?: string;
  followUpDate?: string | null;
}

export interface LeadFilters {
  status?: LeadStatus | 'all';
  serviceDivision?: ServiceDivisionId | 'all';
  search?: string;
}

export interface LeadStats {
  total: number;
  byStatus: Record<LeadStatus, number>;
  byService: Record<string, number>;
  storageMode: 'supabase' | 'local-file';
}
