export type ApplicantStatus = 'applied' | 'interviewing' | 'offered' | 'hired' | 'rejected';

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone?: string;
  appliedAt: string;
  status: ApplicantStatus;
  notes?: string;
  avatarUrl?: string;
}
