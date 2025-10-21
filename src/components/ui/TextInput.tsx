type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string | null;
  id?: string;
};

export default function TextInput({ label, error, id, ...rest }: TextInputProps) {
  const inputId = id ?? `input-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div style={{ marginBottom: 12 }}>
      <label htmlFor={inputId} style={{ display: 'block', fontWeight: 600 }}>
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={!!error}
        {...rest}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: 6,
          border: error ? '1px solid #d9534f' : '1px solid #ccc',
        }}
      />
      {error && (
        <div role="alert" style={{ color: '#d9534f', marginTop: 6 }}>
          {error}
        </div>
      )}
    </div>
  );
}
