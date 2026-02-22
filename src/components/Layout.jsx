import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, Receipt, Users, PlusCircle } from 'lucide-react';

const Layout = () => {
    const { user, logout } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const getNavItems = () => {
        switch (user.role) {
            case 'student':
                return [
                    { name: 'Dashboard', path: '/dashboard/student', icon: Home },
                ];
            case 'rep':
                return [
                    { name: 'Dashboard', path: '/dashboard/rep', icon: Home },
                    { name: 'Create Request', path: '/dashboard/rep/create', icon: PlusCircle },
                ];
            case 'admin':
                return [
                    { name: 'Overview', path: '/dashboard/admin', icon: Home },
                    { name: 'Create Request', path: '/dashboard/admin/create', icon: PlusCircle },
                ];
            default:
                return [];
        }
    };

    const navItems = getNavItems();
    const location = useLocation();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', position: 'relative', zIndex: 1, backgroundColor: 'var(--color-bg)' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: 'var(--color-surface)',
                borderRight: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                padding: 'var(--spacing-lg) var(--spacing-md)'
            }}>
                <div style={{ marginBottom: 'var(--spacing-xl)', padding: '0 var(--spacing-sm)' }}>
                    <h2 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Receipt size={28} />
                        HomePay
                    </h2>
                    <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '4px' }}>College Payment Tracking</p>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {navItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="btn btn-outline"
                            style={{
                                justifyContent: 'flex-start',
                                border: 'none',
                                backgroundColor: location.pathname === item.path ? 'var(--color-primary-light)' : 'transparent',
                                color: location.pathname === item.path ? 'var(--color-primary)' : 'var(--color-text)',
                            }}
                        >
                            <item.icon size={20} />
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-md)' }}>
                    <div style={{ marginBottom: 'var(--spacing-md)', padding: '0 var(--spacing-sm)' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</p>
                        <p className="text-muted" style={{ textTransform: 'capitalize' }}>
                            {user.role} • {user.department}
                            {user.role !== 'admin' && ` • ${user.semester} • Div ${user.division}`}
                        </p>
                    </div>
                    <button
                        onClick={logout}
                        className="btn"
                        style={{ width: '100%', justifyContent: 'flex-start', backgroundColor: '#fef2f2', color: 'var(--color-danger-text)' }}
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: 'var(--spacing-xl)', overflowY: 'auto' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
