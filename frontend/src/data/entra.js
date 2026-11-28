const entraQuestions = [
    {
        id: "entra-001",
        type: "multiple-choice",
        category: "Entra ID",
        question: "Which feature provides just-in-time privileged role activation?",
        options: [
            "Conditional Access",
            "Privileged Identity Management",
            "Access Reviews",
            "Identity Protection"
        ],
        answer: "Privileged Identity Management",
        explanation: "PIM provides time-limited activation of eligible privileged role assignments."
    },
    {
        id: "entra-002",
        type: "true-false",
        category: "Entra ID",
        question: "Conditional Access policies can require MFA based on location.",
        options: ["True", "False"],
        answer: "True",
        explanation: "Conditional Access can evaluate network location as a condition when applying access controls."
    },
    {
        id: "entra-003",
        type: "written",
        category: "Entra ID",
        question: "What does PHS stand for in hybrid identity?",
        answers: ["Password Hash Synchronization", "Password Hash Synchronisation"],
        explanation: "PHS synchronises a derived hash of the on-premises password hash to Microsoft Entra ID."
    },
    {
        id: "entra-004",
        type: "flashcard",
        category: "Entra ID",
        question: "What is the difference between PHS and PTA?",
        answer: "Password Hash Synchronisation enables cloud authentication using synchronised password hashes. Pass-through Authentication validates passwords against on-premises Active Directory through authentication agents."
    }
];

export default entraQuestions;