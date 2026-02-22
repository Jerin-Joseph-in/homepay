import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const RepDashboard = () => {
    const { user } = useAuth();
    const { getRequestsForUser, getPaymentsForRequest, closeRequest, getUsers } = useData();

    const [selectedRequest, setSelectedRequest] = useState(null);
    const requests = getRequestsForUser();
    const users = getUsers();

    const calculateCollected = (reqId) => {
        const pays = getPaymentsForRequest(reqId);
        return pays.reduce((sum, p) => sum + p.amount, 0);
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
                <div>
                    <h1 className="display-title" style={{ marginBottom: '0' }}>Representative Dashboard</h1>
                    <p className="text-muted">Manage your department collections.</p>
                </div>
                <a href="/dashboard/rep/create" className="btn btn-primary">
                    + New Request
                </a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-lg)' }}>
                {requests?.map(req => {
                    const collected = calculateCollected(req.id);
                    const isActive = req.status === 'active';

                    return (
                        <div key={req.id} className="card">
                            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>{req.title}</h3>
                                <span className={`badge ${isActive ? 'badge-warning' : 'badge-success'}`}>
                                    {isActive ? 'Collecting' : 'Closed'}
                                </span>
                            </div>
                            <p className="text-muted" style={{ marginBottom: 'var(--spacing-md)' }}>{req.description}</p>

                            <div style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-lg)' }}>
                                <div className="flex justify-between" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                    <span className="text-muted">Target per student:</span>
                                    <span style={{ fontWeight: 600 }}>${req.amount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted">Total Collected:</span>
                                    <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>${collected}</span>
                                </div>
                                <div className="flex justify-between" style={{ marginTop: 'var(--spacing-sm)' }}>
                                    <span className="text-muted">Deadline:</span>
                                    <span style={{ fontWeight: 500 }}>{new Date(req.deadline).toLocaleDateString()}</span>
                                </div>
                            </div>

                            {isActive && (
                                <div className="flex gap-2" style={{ gap: 'var(--spacing-md)' }}>
                                    <button
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                        onClick={() => setSelectedRequest(req)}
                                    >
                                        View Details
                                    </button>
                                    <button
                                        className="btn btn-outline"
                                        style={{ flex: 1 }}
                                        onClick={() => closeRequest(req.id)}
                                    >
                                        Mark as Closed
                                    </button>
                                </div>
                            )}
                            {!isActive && (
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={() => setSelectedRequest(req)}
                                >
                                    View Details
                                </button>
                            )}
                        </div>
                    )
                })}
            </div>

            {requests.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                    <p className="text-muted">You haven't created any requests yet.</p>
                </div>
            )}

            {selectedRequest && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: 'var(--spacing-md)'
                }}>
                    <div className="card" style={{
                        width: '100%',
                        maxWidth: '500px',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Payment Details</h2>
                            <button onClick={() => setSelectedRequest(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-text)' }}>&times;</button>
                        </div>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>{selectedRequest.title}</h3>

                        <div style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-lg)' }}>
                            <div className="flex justify-between" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                <span className="text-muted">Total Collected:</span>
                                <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>${calculateCollected(selectedRequest.id)}</span>
                            </div>
                        </div>

                        <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Students who paid:</h4>
                        {(() => {
                            const payments = getPaymentsForRequest(selectedRequest.id);
                            if (payments.length === 0) {
                                return <p className="text-muted" style={{ padding: 'var(--spacing-md) 0' }}>No payments yet.</p>;
                            }
                            return (
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {payments.map(p => {
                                        const student = users.find(u => u.id === p.studentId);
                                        return (
                                            <li key={p.id} className="flex justify-between items-center" style={{ padding: 'var(--spacing-sm) 0', borderBottom: '1px solid var(--color-border)' }}>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{student ? student.name : 'Unknown Student'}</div>
                                                    {student && (
                                                        <div className="text-muted" style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                                                            <div>{student.email}</div>
                                                            <div>{student.department} {student.semester ? `- Sem ${student.semester}` : ''} {student.division ? `- Div ${student.division}` : ''}</div>
                                                        </div>
                                                    )}
                                                    <div className="text-muted" style={{ fontSize: '0.85rem', marginTop: '4px' }}>{new Date(p.paymentDate).toLocaleString()}</div>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-primary)' }}>${p.amount}</div>
                                                    {selectedRequest.amount > p.amount ? (
                                                        <span className="badge badge-warning" style={{ fontSize: '0.75rem', marginTop: '4px', display: 'inline-block' }}>Partial Payment (Due: ${selectedRequest.amount - p.amount})</span>
                                                    ) : (
                                                        <span className="badge badge-success" style={{ fontSize: '0.75rem', marginTop: '4px', display: 'inline-block' }}>Fully Paid</span>
                                                    )}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            );
                        })()}

                        <button className="btn btn-outline" style={{ width: '100%', marginTop: 'var(--spacing-lg)' }} onClick={() => setSelectedRequest(null)}>
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RepDashboard;
