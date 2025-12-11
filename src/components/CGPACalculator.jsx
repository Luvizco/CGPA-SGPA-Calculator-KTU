import { useState } from 'react';
import { Card } from './common/Card';
import { Input } from './common/Input';
import { Button } from './common/Button';
import { calculateCGPA } from '../utils/calculator';

export const CGPACalculator = () => {
    const [semesters, setSemesters] = useState([
        { id: 1, name: 'Semester 1', credit: 21, sgpa: '' },
        { id: 2, name: 'Semester 2', credit: 21, sgpa: '' }
    ]);
    const [result, setResult] = useState(null);

    const addSemester = () => {
        setSemesters(prev => [
            ...prev,
            { id: Date.now(), name: `Semester ${prev.length + 1}`, credit: 21, sgpa: '' }
        ]);
    };

    const removeSemester = (id) => {
        setSemesters(prev => prev.filter(s => s.id !== id));
    };

    const updateSemester = (id, field, value) => {
        setSemesters(prev => prev.map(s =>
            s.id === id ? { ...s, [field]: value } : s
        ));
    };

    const handleCalculate = () => {
        const res = calculateCGPA(semesters);
        setResult(res);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '42rem', margin: '0 auto' }}>
            <Card title="CGPA Calculator" subtitle="Enter your SGPA and Credits for each semester">
                <div>
                    <div className="calc-header" style={{ gridTemplateColumns: '5fr 3fr 3fr 1fr' }}>
                        <div>Semester</div>
                        <div>Credits</div>
                        <div>SGPA</div>
                        <div></div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {semesters.map((sem) => (
                            <div key={sem.id} className="calc-grid animate-fade-in" style={{ gridTemplateColumns: '5fr 3fr 3fr 1fr' }}>
                                <Input
                                    placeholder="Semester Name"
                                    value={sem.name}
                                    onChange={(e) => updateSemester(sem.id, 'name', e.target.value)}
                                />
                                <Input
                                    type="number"
                                    min="0"
                                    value={sem.credit}
                                    onChange={(e) => updateSemester(sem.id, 'credit', e.target.value)}
                                />
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    min="0" max="10" step="0.01"
                                    value={sem.sgpa}
                                    onChange={(e) => updateSemester(sem.id, 'sgpa', e.target.value)}
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    {semesters.length > 1 && (
                                        <button
                                            onClick={() => removeSemester(sem.id)}
                                            style={{
                                                padding: '0.5rem',
                                                color: 'var(--text-muted)',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer'
                                            }}
                                            title="Remove Semester"
                                        >
                                            <TrashIcon />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                        <Button variant="secondary" onClick={addSemester} style={{ fontSize: '0.875rem' }}>
                            <PlusIcon className="w-4 h-4" /> Add Semester
                        </Button>
                        <Button onClick={handleCalculate} style={{ backgroundColor: 'var(--secondary)', boxShadow: '0 4px 6px -1px rgba(236, 72, 153, 0.3)' }}>
                            Calculate CGPA
                        </Button>
                    </div>
                </div>
            </Card>

            {result && (
                <Card className="result-card cgpa">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row items-center gap-6" style={{ justifyContent: 'space-between' }}>
                            <div className="text-center md:text-left">
                                <p className="result-label">Your CGPA</p>
                                <h2 className="result-value">{result.cgpa}</h2>
                            </div>

                            <div className="text-right">
                                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '0.5rem', backdropFilter: 'blur(4px)' }}>
                                    <p className="result-label" style={{ fontSize: '0.75rem', marginBottom: '0.25rem' }}>Classification</p>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>{result.classification}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                            <div>
                                <p className="result-label">Equivalent Percentage</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{result.percentage}%</p>
                            </div>
                            <div>
                                <p className="result-label">Total Credits</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{result.totalCredits}</p>
                            </div>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

const PlusIcon = ({ className }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '0.25rem' }}>
        <path d="M12 5v14M5 12h14" />
    </svg>
);

const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
);
