import { Link, Outlet } from 'react-router';
import { AuthProvider, useAuth } from '@/lib/auth';
import { paths } from '@/config/paths';

const logo = '/logo.svg';

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <div>
            <img src={logo} alt="PanPan" />
            <div>
                <h3>MENU / HOME / ADMIN</h3>
                {user ? (
                    <>
                        <nav>
                            <Link to={paths.admin.path}>Catalog</Link>
                            {' | '}
                            <Link to={paths.admin.newsletter.path}>Newsletter</Link>
                        </nav>
                        <span>USER: {user.email}</span>
                        <button onClick={() => logout()}>Log out</button>
                    </>
                ) : (
                    <Link to={paths.auth.login.path}>login</Link>
                )}
            </div>
        </div>
    )
}

const Layout = () => {
    return (
        <AuthProvider>
            <Header />
            <Outlet />
        </AuthProvider>
    )
}

export default Layout;
