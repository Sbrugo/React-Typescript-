import { createApplicant, getApplicants } from './services/applicants';

(async () => {
  console.log(await getApplicants());

  const newApp = await createApplicant({
    name: 'Test',
    email: 'test@example.com',
    appliedAt: new Date().toISOString(),
    status: 'applied',
  });
  console.log(newApp);
})();
