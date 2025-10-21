import { render, screen } from '@testing-library/react';
import TextInput from './TextInput';

describe('TextInput Component', () => {
  it('should render correctly', () => {
    render(<TextInput label="Nombre" />);
    expect(screen.getByLabelText('Nombre')).toBeInTheDocument();
  });

  it('should display error message when error prop is provided', () => {
    render(<TextInput label="Email" error="Invalid email address" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email address');
  });

  it('should associate label with input using id', () => {
    render(<TextInput label="Username" id="username-input" />);
    const input = screen.getByLabelText('Username');
    expect(input).toHaveAttribute('id', 'username-input');
  });
});
