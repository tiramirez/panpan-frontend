import { FormEvent, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth, SignInStep } from '@/lib/auth';
import { paths } from '@/config/paths';

type Stage = 'credentials' | 'newPassword' | 'totp';

const stageFor = (step: SignInStep): Stage | null => {
    switch (step) {
        case 'DONE':
            return null;
        case 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED':
            return 'newPassword';
        case 'CONFIRM_SIGN_IN_WITH_TOTP_CODE':
            return 'totp';
        default:
            throw new Error(`Unsupported sign-in step: ${step}`);
    }
};

const Login = () => {
    const { user, login, confirmNewPassword, confirmTotp } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname ?? paths.admin.path;

    const [stage, setStage] = useState<Stage>('credentials');
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const field = (name: string) => String(formData.get(name) ?? '').trim();

        setError(null);
        setSubmitting(true);
        try {
            let step: SignInStep;
            if (stage === 'credentials') {
                step = await login(field('email'), String(formData.get('password') ?? ''));
            } else if (stage === 'newPassword') {
                step = await confirmNewPassword(String(formData.get('newPassword') ?? ''));
            } else {
                step = await confirmTotp(field('code'));
            }

            const next = stageFor(step);
            if (next) {
                setStage(next);
            } else {
                navigate(from, { replace: true });
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Sign-in failed');
        } finally {
            setSubmitting(false);
        }
    };

    if (user) {
        return <Navigate to={from} replace />;
    }

    return (
        <div>
            <h2>LOGIN!</h2>
            <form onSubmit={handleSubmit}>
                {stage === 'credentials' && (
                    <>
                        <div>
                            <label htmlFor="email">Email</label>
                            <input id="email" name="email" type="email" autoComplete="username" required />
                        </div>
                        <div>
                            <label htmlFor="password">Password</label>
                            <input id="password" name="password" type="password" autoComplete="current-password" required />
                        </div>
                    </>
                )}
                {stage === 'newPassword' && (
                    <div>
                        <p>Choose a new password to finish your first sign-in.</p>
                        <label htmlFor="newPassword">New password</label>
                        <input id="newPassword" name="newPassword" type="password" autoComplete="new-password" minLength={12} required />
                    </div>
                )}
                {stage === 'totp' && (
                    <div>
                        <label htmlFor="code">Authenticator code</label>
                        <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" required />
                    </div>
                )}
                {error && <p role="alert">{error}</p>}
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Signing in...' : stage === 'credentials' ? 'Log in' : 'Continue'}
                </button>
            </form>
        </div>
    );
};

export default Login;
