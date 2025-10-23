/* eslint-disable */
import { useEffect, useState } from 'react';
import { Applicant } from '../../types/applicant';
import { createApplicant, getApplicants } from '../../services/applicants';
import ApplicantForm from './ApplicantForm';

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState<Array<Applicant>>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    getApplicants()
      .then((data) => setApplicants(data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (data: { name: string; email: string; phone?: string }) => {
    const normalizedData = { ...data, phone: data.phone ?? undefined };
    const newApplicant = await createApplicant({
      ...normalizedData,
      appliedAt: new Date().toISOString(),
      status: 'applied',
    });
    setApplicants((prev) => [...prev, newApplicant]);
  };
  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-4">Applicant Manager</h1>
      <ApplicantForm onSubmit={handleCreate} />
      <ul className="mt-6 space-y-2">
        {applicants.map((a) => (
          <li key={a.id} className="p-2 bg-gray-100 rounded">
            <strong>{a.name}</strong> — {a.email} {a.phone && `— ${a.phone}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
