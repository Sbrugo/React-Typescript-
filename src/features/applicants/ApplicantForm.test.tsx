import { fireEvent, screen, render, waitFor } from '@testing-library/react';
import ApplicantForm from './ApplicantForm';

it('submit valid data', async () => {
  const handleSubmit = vi.fn();
  render(<ApplicantForm onSubmit={handleSubmit} />);

  fireEvent.input(screen.getByLabelText('Nombre'), { target: { value: 'Juan Pérez' } });
  fireEvent.input(screen.getByLabelText('Email'), { target: { value: 'juanperez@example.com' } });
  fireEvent.input(screen.getByLabelText('Teléfono'), { target: { value: '123456789' } });

  fireEvent.click(screen.getByRole('button', { name: /guardar/i }));

  await waitFor(() =>
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Juan Pérez',
        email: 'juanperez@example.com',
        phone: '123456789',
      }),
      expect.anything()
    )
  );
});

it('muestra errores cuando los campos requeridos están vacíos', async () => {
  const handleSubmit = vi.fn();
  render(<ApplicantForm onSubmit={handleSubmit} />);

  fireEvent.submit(screen.getByRole('button', { name: /guardar/i }));

  await waitFor(() => {
    expect(screen.getByText('Nombre obligatorio')).toBeInTheDocument();
    expect(screen.getByText('Email obligatorio')).toBeInTheDocument();
  });

  expect(handleSubmit).not.toHaveBeenCalled();
});

it('muestra error si el email no es válido', async () => {
  const handleSubmit = vi.fn();
  render(<ApplicantForm onSubmit={handleSubmit} />);

  fireEvent.input(screen.getByLabelText(/nombre/i), { target: { value: 'Sofía' } });
  fireEvent.input(screen.getByLabelText(/email/i), { target: { value: 'no-es-un-email' } });
  fireEvent.submit(screen.getByRole('button', { name: /guardar/i }));

  await waitFor(() => {
    expect(screen.getByText('Email inválido')).toBeInTheDocument();
  });

  expect(handleSubmit).not.toHaveBeenCalled();
});
