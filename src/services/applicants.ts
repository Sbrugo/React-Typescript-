const STORAGE_KEY = 'applicants_demo';

export const getApplicants = async () => {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createApplicant = async (applicant: any) => {
  const apps = await getApplicants();
  const newApp = { id: Date.now().toString(), ...applicant };
  apps.push(newApp);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  return newApp;
};
