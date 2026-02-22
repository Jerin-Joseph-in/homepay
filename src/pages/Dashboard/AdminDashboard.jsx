import { useData } from '../../context/DataContext';

const AdminDashboard = () => {
    const { requests, getPaymentsForRequest, closeRequest } = useData();

    const totalCollectedAll = requests.reduce((total, req) => {
        const pays = getPaymentsForRequest(req.id);
        const reqTotal = pays.reduce((sum, p) => sum + p.amount, 0);
        return total + reqTotal;
    }, 0);

    const activeRequestsCount = requests.filter(r => r.status === 'active').length;

    return (
        <div>
            <h1 className="display-title">Admin Overview</h1>
            <p className="text-muted" style={{ marginBottom: 'var(--spacing-xl)' }}>
                High-level view of all collections across departments.
            </p>

            {/* Summary Analytics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
                    <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Total Collected System-Wide</p>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-text)' }}>${totalCollectedAll}</h2>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--color-warning)' }}>
                    <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Active Campaigns</p>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-text)' }}>{activeRequestsCount}</h2>
                </div>
                <div className="card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                    <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Total Requests Made</p>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-text)' }}>{requests.length}</h2>
                </div>
            </div>

            <h2 className="section-title">All Payment Requests</h2>

            <div className="card" style={{ overflowX: 'auto', padding: 0 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'var(--color-surface-hover)', borderBottom: '1px solid var(--color-border)' }}>
                            <th style={{ padding: 'var(--spacing-md)' }}>Title</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Creator</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Target (Dept/Sem/Div)</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Target/Student</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Total Collected</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Status</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests?.map(req => {
                            const collected = getPaymentsForRequest(req.id).reduce((sum, p) => sum + p.amount, 0);
                            const isActive = req.status === 'active';

                            return (
                                <tr key={req.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: 'var(--spacing-md)', fontWeight: 500 }}>{req.title}</td>
                                    <td style={{ padding: 'var(--spacing-md)', color: 'var(--color-text-muted)' }}>{req.createdBy}</td>
                                    <td style={{ padding: 'var(--spacing-md)' }}>
                                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                                            <span className="badge" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>{req.department}</span>
                                            <span className="badge" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>{req.semester}</span>
                                            <span className="badge" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>Div {req.division}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: 'var(--spacing-md)' }}>${req.amount}</td>
                                    <td style={{ padding: 'var(--spacing-md)', fontWeight: 700, color: 'var(--color-primary)' }}>${collected}</td>
                                    <td style={{ padding: 'var(--spacing-md)' }}>
                                        <span className={`badge ${isActive ? 'badge-warning' : 'badge-success'}`}>
                                            {isActive ? 'Active' : 'Closed'}
                                        </span>
                                    </td>
                                    <td style={{ padding: 'var(--spacing-md)' }}>
                                        {isActive && (
                                            <button
                                                className="btn btn-outline"
                                                style={{ padding: '0.25rem 0.625rem', fontSize: '0.75rem' }}
                                                onClick={() => closeRequest(req.id)}
                                            >
                                                Close
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                {requests.length === 0 && (
                    <div style={{ padding: 'var(--spacing-xl)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                        No requests found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
