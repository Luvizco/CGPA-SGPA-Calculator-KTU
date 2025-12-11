/**
 * KTU Grading Table
 * Grade | GP | % Marks
 * S     | 10 | >= 90
 * A+    | 9  | 85-89
 * A     | 8.5| 80-84
 * B+    | 8  | 75-79
 * B     | 7.5| 70-74
 * C+    | 7  | 65-69
 * C     | 6.5| 60-64
 * D     | 6  | 55-59
 * P     | 5.5| 50-54
 * F     | 0  | < 50
 * F/FE/I| 0  | Special
 */

export const GRADES = {
    'S': 10,
    'A+': 9,
    'A': 8.5,
    'B+': 8,
    'B': 7.5,
    'C+': 7,
    'C': 6.5,
    'D': 6,
    'P': 5.5,
    'F': 0,
    'FE': 0,
    'I': 0
};

/**
 * Get Grade Point from Grade
 * @param {string} grade 
 * @returns {number} Grade Point
 */
export const getGradePoint = (grade) => {
    return GRADES[grade.toUpperCase()] ?? 0;
};

/**
 * Get Grade from Marks (Percentage)
 * @param {number} marks 
 * @returns {object} { grade, gp }
 */
export const getGradeFromMarks = (marks) => {
    if (marks >= 90) return { grade: 'S', gp: 10 };
    if (marks >= 85) return { grade: 'A+', gp: 9 };
    if (marks >= 80) return { grade: 'A', gp: 8.5 };
    if (marks >= 75) return { grade: 'B+', gp: 8 };
    if (marks >= 70) return { grade: 'B', gp: 7.5 };
    if (marks >= 65) return { grade: 'C+', gp: 7 };
    if (marks >= 60) return { grade: 'C', gp: 6.5 };
    if (marks >= 55) return { grade: 'D', gp: 6 };
    if (marks >= 50) return { grade: 'P', gp: 5.5 };
    return { grade: 'F', gp: 0 };
};

/**
 * Calculate SGPA
 * @param {Array<{credit: number, gp: number}>} subjects 
 * @returns {object} { sgpa, totalCredits, totalPoints, percentage }
 */
export const calculateSGPA = (subjects) => {
    let totalCredits = 0;
    let totalPoints = 0;

    subjects.forEach(sub => {
        const credit = parseFloat(sub.credit || 0);
        const gp = parseFloat(sub.gp || 0);

        // Ignore subjects with 0 credits if that's a use case (audit courses), 
        // but usually they affect if failed? KTU rules say Auditor does not affect SGPA/CGPA.
        // Assuming valid academic courses.
        if (credit > 0) {
            totalCredits += credit;
            totalPoints += (credit * gp);
        }
    });

    const sgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;
    const percentage = (sgpa * 10) - 2.5; // KTU formula might only apply to CGPA commonly, but requested for SGPA too.

    return {
        sgpa: parseFloat(sgpa.toFixed(2)),
        totalCredits,
        totalPoints,
        percentage: percentage > 0 ? parseFloat(percentage.toFixed(2)) : 0
    };
};

/**
 * Calculate CGPA
 * @param {Array<{credit: number, sgpa: number}>} semesters 
 * @returns {object} { cgpa, totalCredits, percentage, classification }
 */
export const calculateCGPA = (semesters) => {
    let totalCredits = 0;
    let totalPoints = 0; // Sum of (SGPA * Credit)

    semesters.forEach(sem => {
        const credit = parseFloat(sem.credit || 0);
        const sgpa = parseFloat(sem.sgpa || 0);

        if (credit > 0) {
            totalCredits += credit;
            totalPoints += (sgpa * credit);
        }
    });

    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;
    const percentage = (cgpa * 10) - 2.5;

    let classification = "Not Qualified";
    // Assuming passed
    if (cgpa >= 8.0) {
        classification = "First Class with Distinction";
    } else if (cgpa >= 6.5) {
        classification = "First Class";
    } else {
        classification = "Second Class"; // Implied or Pass? Usually KTU has Second Class. 
        // User only specified First Class logic, but standard fallback is Second Class or Pass.
        // Leaving as "Second Class" if passed (>=5 or 6 usually). 
        // Or just empty if < 6.5? The request said specifically:
        // First Class with Distinction -> >= 8.0
        // First Class -> >= 6.5
        // Effectively anything else is just "Pass" or "Second Class".
    }

    return {
        cgpa: parseFloat(cgpa.toFixed(2)),
        totalCredits,
        percentage: percentage > 0 ? parseFloat(percentage.toFixed(2)) : 0,
        classification
    };
};
