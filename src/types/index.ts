export type ProjectType =
  | 'roof-replacement'
  | 'kitchen-remodel'
  | 'bathroom-remodel'
  | 'deck-patio'
  | 'fence'
  | 'hvac-replacement'
  | 'electrical-panel'
  | 'plumbing'
  | 'room-addition'
  | 'adu-garage'
  | 'pool'
  | 'window-door';

export type StateCode = string;

export interface PermitRequirement {
  type: 'building' | 'electrical' | 'plumbing' | 'mechanical';
  required: boolean;
  notes: string;
}

export interface ProjectData {
  type: ProjectType;
  state: StateCode;
  projectValue?: number;
  squareFootage?: number;
  contractorName?: string;
  contractorLicense?: string;
  ownerName?: string;
  address?: string;
  description?: string;
}

export interface PermitInfo {
  permits: PermitRequirement[];
  documents: string[];
  timeline: {
    min: number;
    max: number;
    unit: 'days' | 'weeks';
    complexity: 'simple' | 'medium' | 'complex';
  };
  inspections: string[];
  rejectionReasons: string[];
  costEstimate: {
    min: number;
    max: number;
    basis: string;
  };
  scopeTemplate: string;
}
