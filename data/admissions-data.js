// UW Seattle Admission Data — 2025-2026 Cycle
// Sources: washington.edu, Common Data Set 2025-2026

const UW_ADMISSIONS_DATA = {
    university: {
        name: "University of Washington — Seattle",
        academicYear: "2025-2026",
        enrollment: {
            totalUndergraduates: 40996,
            totalGraduateStudents: 16287,
            grandTotal: 57283
        },
        overallAcceptanceRate: 0.417, // 30446 / 72933
        avgGPA: 3.84, // From gpaProfile
        gpaDistribution: {
            "4.0": 0.1812,
            "3.75-3.99": 0.5807,
            "3.50-3.74": 0.1808,
            "3.25-3.49": 0.0442,
            "3.00-3.24": 0.0100,
            "2.50-2.99": 0.0024,
            "2.00-2.49": 0.0007,
            "Below 2.0": 0.0000
        },
        totalApplicants: 72933,
        totalAdmitted: 30446,
        residencyFirstYear: {
            inState: { applied: 15260, admitted: 6980, enrolled: 4595 },
            outOfState: { applied: 44619, admitted: 18813, enrolled: 1843 },
            international: { applied: 13054, admitted: 4653, enrolled: 691 }
        },
        transferAdmissions: {
            applicants: 5830,
            admitted: 2469,
            enrolled: 1685,
            minimumGPA: 2.00
        }
    },

    firstYearMajors: [
        {
            id: "cs",
            name: "Computer Science",
            college: "Paul G. Allen School",
            avgGPA: 3.95,
            acceptanceRate: { inState: 0.37, outOfState: 0.05, international: 0.02 },
            admissionType: "Direct to Major",
            competitiveness: "Very High",
            requiredCourses: ["Calculus I"],
            recommendedCourses: ["Physics I", "Programming (any language)"],
            notes: "Must list CS as first-choice major. Holistic review."
        },
        {
            id: "me",
            name: "Mechanical Engineering",
            college: "College of Engineering",
            avgGPA: 3.87,
            acceptanceRate: { inState: 0.43, outOfState: 0.37, international: 0.25 },
            admissionType: "Direct to College",
            competitiveness: "High",
            requiredCourses: ["Calculus I", "Physics I"],
            recommendedCourses: ["Chemistry I"],
            notes: "Admitted to College of Engineering (undeclared)."
        },
        {
            id: "business",
            name: "Business Administration",
            college: "Foster School of Business",
            avgGPA: 3.80,
            acceptanceRate: { inState: 0.40, outOfState: 0.25, international: 0.20 },
            admissionType: "Direct to Major",
            competitiveness: "High",
            requiredCourses: ["Macroeconomics", "Microeconomics"],
            recommendedCourses: ["Calculus I"],
            notes: "Direct admission available."
        },
        {
            id: "biology",
            name: "Biology",
            college: "College of Arts & Sciences",
            avgGPA: 3.60,
            acceptanceRate: { inState: 0.55, outOfState: 0.45, international: 0.35 },
            admissionType: "Pre-Major",
            competitiveness: "Moderate",
            requiredCourses: ["Biology I", "Chemistry I"],
            recommendedCourses: [],
            notes: "Open major — declare later."
        }
    ],

    transferMajors: [
        {
            id: "cs",
            name: "Computer Science",
            college: "Paul G. Allen School",
            avgGPA: 3.98,
            acceptanceRate: { inState: 0.25, outOfState: 0.03, international: 0.01 },
            admissionType: "Departmental Admission",
            competitiveness: "Extremely High",
            requiredCourses: ["Calculus I", "Calculus II", "Calculus III", "Physics I", "Physics II", "CSE 142", "CSE 143"],
            recommendedCourses: ["Linear Algebra", "Discrete Math"],
            notes: "Extremely competitive for transfers. Requires complete prereq sequence."
        },
        {
            id: "me",
            name: "Mechanical Engineering",
            college: "College of Engineering",
            avgGPA: 3.91,
            acceptanceRate: { inState: 0.35, outOfState: 0.20, international: 0.15 },
            admissionType: "Departmental Admission",
            competitiveness: "Very High",
            requiredCourses: ["Calculus I", "Calculus II", "Calculus III", "Physics I", "Physics II", "Physics III", "Chemistry I", "Differential Equations"],
            recommendedCourses: ["Linear Algebra"],
            notes: "Must have all prerequisites completed before transferring."
        },
        {
            id: "business",
            name: "Business Administration",
            college: "Foster School of Business",
            avgGPA: 3.85,
            acceptanceRate: { inState: 0.30, outOfState: 0.15, international: 0.10 },
            admissionType: "Departmental Admission",
            competitiveness: "Very High",
            requiredCourses: ["Microeconomics", "Macroeconomics", "Calculus I", "Statistics", "Financial Accounting"],
            recommendedCourses: ["Business Communication"],
            notes: "Requires specific UW equivalent courses for transfer."
        },
        {
            id: "biology",
            name: "Biology",
            college: "College of Arts & Sciences",
            avgGPA: 3.65,
            acceptanceRate: { inState: 0.50, outOfState: 0.40, international: 0.30 },
            admissionType: "Minimum Requirements",
            competitiveness: "Moderate",
            requiredCourses: ["Biology I", "Biology II", "Chemistry I", "Chemistry II", "Organic Chemistry I"],
            recommendedCourses: ["Physics I", "Statistics"],
            notes: "Must meet minimum transfer requirements."
        }
    ],

    allCourses: [
        "Calculus I", "Calculus II", "Calculus III",
        "Linear Algebra", "Differential Equations", "Discrete Math",
        "Statistics",
        "Physics I", "Physics II", "Physics III",
        "Chemistry I", "Chemistry II",
        "Organic Chemistry I", "Organic Chemistry II",
        "Biology I", "Biology II",
        "CSE 142", "CSE 143",
        "Programming (any language)",
        "Microeconomics", "Macroeconomics",
        "Financial Accounting", "Business Communication"
    ]
};
