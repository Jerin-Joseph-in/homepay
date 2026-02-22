import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const CreateRequest = () => {
    const { createRequest } = useData();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        amount: '',
        deadline: '',
        department: '',
        semester: '',
        division: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const returnPath = user.role === 'admin' ? '/dashboard/admin' : '/dashboard/rep';

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.department || !formData.semester || !formData.division) {
            setError("Please fill out all Target fields.");
            return;
        }
        createRequest({
            ...formData,
            amount: Number(formData.amount)
        });
        navigate(returnPath);
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <button
                className="btn btn-outline"
                style={{ marginBottom: 'var(--spacing-lg)', border: 'none', paddingLeft: 0 }}
                onClick={() => navigate(returnPath)}
            >
                ← Back to Dashboard
            </button>

            <div className="card">
                <h2 className="section-title">Create Payment Request</h2>
                <p className="text-muted" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    Fill in the details to request collections from students.
                </p>

                {error && (
                    <div style={{ backgroundColor: 'var(--color-danger-bg)', color: 'var(--color-danger-text)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-md)', fontSize: '0.875rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="title">Title (e.g., Printing Fee)</label>
                        <input
                            id="title" name="title"
                            type="text" className="input-field"
                            value={formData.title} onChange={handleInputChange} required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="description">Description</label>
                        <textarea
                            id="description" name="description"
                            className="input-field"
                            style={{ resize: 'vertical', minHeight: '80px' }}
                            value={formData.description} onChange={handleInputChange} required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="amount">Amount ($)</label>
                            <input
                                id="amount" name="amount"
                                type="number" min="1" step="0.01" className="input-field"
                                value={formData.amount} onChange={handleInputChange} required
                            />
                        </div>

                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="deadline">Deadline</label>
                            <input
                                id="deadline" name="deadline"
                                type="date" className="input-field"
                                value={formData.deadline} onChange={handleInputChange} required
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="department">Target Department</label>
                            <select
                                id="department" name="department"
                                className="input-field"
                                value={formData.department} onChange={handleInputChange} required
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
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label" htmlFor="semester">Target Semester</label>
                            <select
                                id="semester" name="semester"
                                className="input-field"
                                value={formData.semester} onChange={handleInputChange} required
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
                            <label className="input-label" htmlFor="division">Target Division</label>
                            <select
                                id="division" name="division"
                                className="input-field"
                                value={formData.division} onChange={handleInputChange} required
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

                    <div style={{ marginTop: 'var(--spacing-lg)', display: 'flex', justifyContent: 'flex-end' }}>
                        <button type="submit" className="btn btn-primary" style={{ minWidth: '120px' }}>
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateRequest;
