import { useState } from 'react';
import { Card } from './common/Card';
import { Input } from './common/Input';
import { Select } from './common/Select';
import { Button } from './common/Button';
import { calculateSGPA, getGradeFromMarks, GRADES, getGradePoint } from '../utils/calculator';

const GRADES_OPTIONS = Object.keys(GRADES).map(g => ({ label: g, value: g }));

export const SGPACalculator = () => {
    const [subjects, setSubjects] = useState([
        { id: 1, name: 'Subject 1', credit: 3, grade: 'S' }
    ]);
    const [result, setResult] = useState(null);

    const addSubject = () => {
        setSubjects(prev => [
            ...prev,
            { id: Date.now(), name: `Subject ${prev.length + 1}`, credit: 3, grade: 'S' }
        ]);
    };

    const removeSubject = (id) => {
        setSubjects(prev => prev.filter(s => s.id !== id));
    };

    const updateSubject = (id, field, value) => {
        setSubjects(prev => prev.map(s => {
            if (s.id !== id) return s;
            return { ...s, [field]: value };
        }));
    };

    const handleCalculate = () => {
        const subjectsWithGP = subjects.map(s => ({
            credit: parseFloat(s.credit),
            gp: getGradePoint(s.grade)
        }));

        const res = calculateSGPA(subjectsWithGP);
        setResult(res);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '42rem', margin: '0 auto' }}>
            <Card title="SGPA Calculator" subtitle="Select grades for each subject">
                <div>
                    {/* Header Row */}
                    <div className="calc-header" style={{ gridTemplateColumns: '4fr 2fr 3fr 1fr' }}>
                        <div>Subject</div>
                        <div>Credit</div>
                        <div>Grade</div>
                        <div></div>
                    </div>

                    {/* Rows */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {subjects.map((sub) => (
                            <div key={sub.id} className="calc-grid animate-fade-in" style={{ gridTemplateColumns: '4fr 2fr 3fr 1fr' }}>
                                <Input
                                    placeholder="Subject Name"
                                    value={sub.name}
                                    onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                                />
                                <Input
                                    type="number"
                                    min="0"
                                    value={sub.credit}
                                    onChange={(e) => updateSubject(sub.id, 'credit', e.target.value)}
                                />
                                <Select
                                    options={GRADES_OPTIONS}
                                    value={sub.grade}
                                    onChange={(e) => updateSubject(sub.id, 'grade', e.target.value)}
                                />
                                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                    {subjects.length > 1 && (
                                        <button
                                            onClick={() => removeSubject(sub.id)}
                                            style={{
                                                padding: '0.5rem',
                                                color: 'var(--text-muted)',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer'
                                            }}
                                            title="Remove Subject"
                                        >
                                            <TrashIcon />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                        <Button variant="secondary" onClick={addSubject} style={{ fontSize: '0.875rem' }}>
                            <PlusIcon className="w-4 h-4" /> Add Subject
                        </Button>
                        <Button onClick={handleCalculate} style={{ boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)', backgroundColor: 'var(--success)' }}>
                            Calculate SGPA
                        </Button>
                    </div>
                </div>
            </Card>

            {result && (
                <Card className="result-card">
                    <div className="flex flex-col md:flex-row items-center gap-6" style={{ justifyContent: 'space-between' }}>
                        <div className="text-center md:text-left">
                            <p className="result-label">Your SGPA</p>
                            <h2 className="result-value">{result.sgpa}</h2>
                        </div>

                        <div className="flex gap-8">
                            <div className="text-center">
                                <p className="result-label">Percentage</p>
                                <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{result.percentage}%</p>
                            </div>
                            <div className="text-center">
                                <p className="result-label">Credits</p>
                                <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{result.totalCredits}</p>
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
