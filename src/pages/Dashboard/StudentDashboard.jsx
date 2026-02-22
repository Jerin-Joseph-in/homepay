import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const StudentDashboard = () => {
    const { user } = useAuth();
    const { getRequestsForUser, getStudentPayments, makePayment } = useData();

    const requests = getRequestsForUser();
    const payments = getStudentPayments(user.id);

    const handlePay = (reqId, amount) => {
        // Mock payment by just creating the record immediately
        makePayment(reqId, amount);
        alert('Payment successful!');
    };

    const hasPaid = (reqId) => {
        return payments.some(p => p.paymentRequestId === reqId && p.paymentStatus === 'paid');
    };

    return (
        <div>
            <h1 className="display-title">Student Portal</h1>
            <p className="text-muted" style={{ marginBottom: 'var(--spacing-xl)' }}>
                View and pay your active requests for {user.department}.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
                {requests?.map(req => {
                    const paid = hasPaid(req.id);
                    return (
                        <div key={req.id} className="card">
                            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                <h3 style={{ fontWeight: 600, fontSize: '1.1rem' }}>{req.title}</h3>
                                <span className={`badge ${paid ? 'badge-success' : 'badge-danger'}`}>
                                    {paid ? 'Paid' : 'Unpaid'}
                                </span>
                            </div>
                            <p className="text-muted" style={{ marginBottom: 'var(--spacing-md)' }}>{req.description}</p>

                            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <div>
                                    <p className="text-muted" style={{ fontSize: '0.75rem' }}>Amount</p>
                                    <p style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-primary)' }}>${req.amount}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p className="text-muted" style={{ fontSize: '0.75rem' }}>Deadline</p>
                                    <p style={{ fontWeight: 500 }}>{new Date(req.deadline).toLocaleDateString()}</p>
                                </div>
                            </div>

                            {!paid && (
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={() => handlePay(req.id, req.amount)}
                                >
                                    Pay Now
                                </button>
                            )}
                        </div>
                    )
                })}
            </div>

            {requests.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                    <p className="text-muted">No active payment requests for your department.</p>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
