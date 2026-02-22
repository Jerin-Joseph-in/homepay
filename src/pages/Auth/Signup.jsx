import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Receipt } from 'lucide-react';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        department: '',
        semester: '',
        division: ''
    });
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password || !formData.role) {
            setError("Please fill all required fields");
            return;
        }
        if (formData.role !== 'admin') {
            if (!formData.department || !formData.semester || !formData.division) {
                setError("Please specify Department, Semester, and Division for this role.");
                return;
            }
        }
        const result = signup(
            formData.name,
            formData.email,
            formData.password,
            formData.role,
            formData.department,
            formData.semester,
            formData.division
        );

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg)', padding: 'var(--spacing-xl) 0', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100 }}>
            <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '450px' }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    <Receipt size={48} color="var(--color-primary)" style={{ margin: '0 auto var(--spacing-md)' }} />
                    <h1 className="display-title" style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-xs)' }}>Create an account</h1>
                    <p className="text-muted">Sign up to get started with HomePay</p>
                </div>

                {error && (
                    <div style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger-text)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-md)', fontSize: '0.875rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            className="input-field"
                            value={formData.name}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="input-field"
                            value={formData.email}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="input-field"
                            value={formData.password}
                            onChange={handleInputChange}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="role">Role</label>
                            <select
                                id="role"
                                name="role"
                                className="input-field"
                                value={formData.role}
                                onChange={handleInputChange}
                            >
                                <option value="student">Student</option>
                                <option value="rep">Representative</option>
                                <option value="admin">Teacher/Admin</option>
                            </select>
                        </div>

                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="department">Department</label>
                            <select
                                id="department"
                                name="department"
                                className="input-field"
                                value={formData.department}
                                onChange={handleInputChange}
                            >
                                <option value="" disabled>Select...</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Artificial Intelligence">Artificial Intelligence</option>
                                <option value="Information Technology">Information Technology</option>
                                <option value="Mechanical Engineering">Mechanical Engineering</option>
                                <option value="Civil Engineering">Civil Engineering</option>
                                <option value="Electrical Engineering">Electrical Engineering</option>
                                <option value="Electronics">Electronics</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="semester">Semester</label>
                            <select
                                id="semester"
                                name="semester"
                                className="input-field"
                                value={formData.semester}
                                onChange={handleInputChange}
                            >
                                <option value="" disabled>Select...</option>
                                <option value="S1">Semester 1</option>
                                <option value="S2">Semester 2</option>
                                <option value="S3">Semester 3</option>
                                <option value="S4">Semester 4</option>
                                <option value="S5">Semester 5</option>
                                <option value="S6">Semester 6</option>
                                <option value="S7">Semester 7</option>
                                <option value="S8">Semester 8</option>
                            </select>
                        </div>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="division">Division/Batch</label>
                            <select
                                id="division"
                                name="division"
                                className="input-field"
                                value={formData.division}
                                onChange={handleInputChange}
                            >
                                <option value="" disabled>Select...</option>
                                <option value="A">Division A</option>
                                <option value="B">Division B</option>
                                <option value="C">Division C</option>
                                <option value="D">Division D</option>
                                <option value="ALL">All Divisions</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>
                        Sign Up
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)', fontSize: '0.875rem' }}>
                    Already have an account?{' '}
                    <a href="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Sign in</a>
                </p>
            </div>
        </div>
    );
};

export default Signup;
