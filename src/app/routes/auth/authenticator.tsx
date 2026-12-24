import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/lib/auth';
import { paths } from '@/config/paths';

const Authenticator = () => {
    const { user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return <div>Loading session...</div>;
    }

    if (!user) {
        // Save the attempted URL so Login can redirect back after login
        return <Navigate to={paths.auth.login.path} replace state={{ from: location }} />;
    }

    return <Outlet />;
};

export default Authenticator;
