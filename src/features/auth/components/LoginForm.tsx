import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { getErrorMessage } from '@/shared/api/errors';
import { Button } from '@/shared/ui/Button';
import FormField from '@/shared/ui/FormField';
import { Input } from '@/shared/ui/Input';
import { useLogin } from '../hooks/useAuthMutations';
import { loginSchema } from '../schemas/loginSchema';
import type { LoginFormData } from '../schemas/loginSchema';
import './LoginForm.scss';

function LoginForm() {
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  // Після успіху сторінка входу перенаправляє користувача (див. LoginPage).
  const submit = handleSubmit((values) => login.mutate(values));

  return (
    <form className="login-form" onSubmit={submit} noValidate>
      <h2 className="login-form__title">Вхід</h2>

      <FormField label="Логін" htmlFor="login-username" error={errors.username?.message}>
        <Input
          id="login-username"
          autoComplete="username"
          invalid={Boolean(errors.username)}
          aria-describedby={errors.username ? 'login-username-error' : undefined}
          {...register('username')}
        />
      </FormField>

      <FormField label="Пароль" htmlFor="login-password" error={errors.password?.message}>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'login-password-error' : undefined}
          {...register('password')}
        />
      </FormField>

      {login.isError && (
        <p className="login-form__error" role="alert">
          {getErrorMessage(login.error)}
        </p>
      )}

      <Button type="submit" variant="primary" loading={login.isPending} loadingLabel="Вхід...">
        Увійти
      </Button>

      <p className="login-form__hint">
        Тестовий обліковий запис DummyJSON: <code>emilys</code> / <code>emilyspass</code>{' '}
        (роль admin).
      </p>
    </form>
  );
}

export default LoginForm;
