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
    <div>
      <h1>Applicant Manager</h1>
      <section style={{ marginBottom: 24 }}>
        <h2>Crear nuevo solicitante</h2>
        <ApplicantForm onSubmit={handleCreate} />
      </section>
      <section>
        <h2>Lista de solicitantes</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <ul>
            {applicants.map((a) => (
              <li key={a.id}>
                <strong>{a.name}</strong> — {a.email}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
