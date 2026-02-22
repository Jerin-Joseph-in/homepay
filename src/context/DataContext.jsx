import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);
    const [payments, setPayments] = useState([]);
    const [users, setUsers] = useState([]);

    // Load data from LocalStorage on mount
    useEffect(() => {
        const savedRequests = JSON.parse(localStorage.getItem('homepay_db_requests') || '[]');
        const savedPayments = JSON.parse(localStorage.getItem('homepay_db_payments') || '[]');
        const savedUsers = JSON.parse(localStorage.getItem('homepay_db_users') || '[]');

        setUsers(savedUsers);

        // Seed some initial data if empty and admin exists
        if (savedRequests.length === 0) {
            const initialRequests = [
                { id: 'req_1', title: 'Annual Fest Printing Fee', description: 'Collection for banner and ID printing', amount: 350, deadline: '2026-03-01', department: 'Computer Science', semester: 'S4', division: 'A', createdBy: 'rep1', status: 'active' },
                { id: 'req_2', title: 'Industrial Tour Advance', description: 'Advance payment for the upcoming trip', amount: 1500, deadline: '2026-03-15', department: 'Mechanical Engineering', semester: 'S6', division: 'ALL', createdBy: 'rep2', status: 'active' }
            ];
            localStorage.setItem('homepay_db_requests', JSON.stringify(initialRequests));
            setRequests(initialRequests);
        } else {
            setRequests(savedRequests);
        }

        if (savedPayments.length === 0) {
            // Optional: Seed initial payments
            setPayments([]);
        } else {
            setPayments(savedPayments);
        }
    }, []);

    const saveRequests = (newRequests) => {
        setRequests(newRequests);
        localStorage.setItem('homepay_db_requests', JSON.stringify(newRequests));
    };

    const savePayments = (newPayments) => {
        setPayments(newPayments);
        localStorage.setItem('homepay_db_payments', JSON.stringify(newPayments));
    };

    // --- Request Actions ---
    const createRequest = (data) => {
        const newRequest = {
            id: `req_${Date.now()}`,
            ...data,
            createdBy: user.id,
            status: 'active'
        };
        saveRequests([...requests, newRequest]);
        return newRequest;
    };

    const closeRequest = (id) => {
        const newRequests = requests.map(r => r.id === id ? { ...r, status: 'closed' } : r);
        saveRequests(newRequests);
    };

    // --- Payment Actions ---
    const makePayment = (requestId, amount) => {
        const newPayment = {
            id: `pay_${Date.now()}`,
            paymentRequestId: requestId,
            studentId: user.id,
            amount,
            paymentStatus: 'paid',
            paymentDate: new Date().toISOString()
        };
        savePayments([...payments, newPayment]);
        return newPayment;
    };

    // --- Data Accessors ---
    const getRequestsForUser = useCallback(() => {
        if (!user) return [];
        if (user.role === 'admin') return requests;
        if (user.role === 'rep') return requests.filter(r => r.createdBy === user.id);
        if (user.role === 'student') {
            const userDept = user.department?.trim().toLowerCase();
            const userSem = user.semester?.trim().toLowerCase();
            const userDiv = user.division?.trim().toLowerCase();

            return requests.filter(r => {
                const reqDept = r.department?.trim().toLowerCase();
                const reqSem = r.semester?.trim().toLowerCase();
                const reqDiv = r.division?.trim().toLowerCase();

                return r.status === 'active' &&
                    (!reqDept || reqDept === userDept) &&
                    (!reqSem || reqSem === userSem) &&
                    (!reqDiv || reqDiv === 'all' || reqDiv === userDiv);
            });
        }
        return [];
    }, [user, requests]);

    const getPaymentsForRequest = (requestId) => {
        return payments.filter(p => p.paymentRequestId === requestId);
    };

    const getStudentPayments = (studentId) => {
        return payments.filter(p => p.studentId === studentId);
    };

    const hasStudentPaid = (requestId, studentId) => {
        return payments.some(p => p.paymentRequestId === requestId && p.studentId === studentId && p.paymentStatus === 'paid');
    };

    const getUsers = () => {
        return users;
    };

    return (
        <DataContext.Provider value={{
            requests,
            payments,
            createRequest,
            closeRequest,
            makePayment,
            getRequestsForUser,
            getPaymentsForRequest,
            getStudentPayments,
            hasStudentPaid,
            getUsers
        }}>
            {children}
        </DataContext.Provider>
    );
};
