import * as yup from 'yup';
import TextInput from '../../components/ui/TextInput';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';

const schema = yup.object({
  name: yup.string().required('Nombre obligatorio'),
  email: yup.string().email('Email invalido').required('Email obligatorio'),
  phone: yup.string().optional(),
});

type FormValues = {
  name: string;
  email: string;
  phone?: string | void;
};

export default function ApplicantForm({
  onSubmit,
  defaultValues,
}: {
  onSubmit: (data: FormValues) => void;
  defaultValues?: Partial<FormValues>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver(schema) as any,
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <TextInput label="Nombre" {...register('name')} error={errors.name?.message} />
      <TextInput label="Email" type="email" {...register('email')} error={errors.email?.message} />
      <TextInput label="Teléfono" type="tel" {...register('phone')} error={errors.phone?.message} />
      <button type="submit">Enviar</button>
    </form>
  );
}
