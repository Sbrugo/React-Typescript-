import api from './api';
import type { Applicant } from '../types/applicant';

export const getApplicants = async (): Promise<Applicant[]> => {
  const res = await api.get<Applicant[]>('/applicants');
  return res.data;
};

export const createApplicant = async (payload: Partial<Applicant>): Promise<Applicant> => {
  const res = await api.post<Applicant>('/applicants', payload);
  return res.data;
};

export const updateApplicant = async (
  id: string,
  payload: Partial<Applicant>
): Promise<Applicant> => {
  const res = await api.put<Applicant>(`/applicants/${id}`, payload);
  return res.data;
};

export const deleteApplicant = async (id: string): Promise<void> => {
  await api.delete(`/applicants/${id}`);
};
