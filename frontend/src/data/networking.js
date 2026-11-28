const networkingQuestions = [
    {
        id: "net-001",
        type: "multiple-choice",
        category: "Networking",
        question: "Which protocol resolves domain names to IP addresses?",
        options: ["DHCP", "DNS", "SMTP", "SNMP"],
        answer: "DNS",
        explanation: "DNS translates domain names into IP addresses."
    },
    {
        id: "net-002",
        type: "true-false",
        category: "Networking",
        question: "TCP is a connection-oriented protocol.",
        options: ["True", "False"],
        answer: "True",
        explanation: "TCP establishes a connection before transmitting data and provides reliable, ordered delivery."
    },
    {
        id: "net-003",
        type: "written",
        category: "Networking",
        question: "What is the default port number for HTTPS?",
        answers: ["443"],
        explanation: "HTTPS uses port 443 by default."
    },
    {
        id: "net-004",
        type: "flashcard",
        category: "Networking",
        question: "What is the difference between a switch and a router?",
        answer: "A switch typically connects devices within a local network using MAC addresses. A router connects different networks and forwards packets using IP addresses."
    }
];

export default networkingQuestions;