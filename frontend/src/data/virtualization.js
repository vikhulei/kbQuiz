const virtualizationQuestions = [
    {
        id: "virt-001",
        type: "multiple-choice",
        category: "Virtualization",
        question: "Which VMware feature migrates a running VM between ESXi hosts?",
        options: [
            "vMotion",
            "Storage vMotion",
            "VMware HA",
            "Fault Tolerance"
        ],
        answer: "vMotion",
        explanation: "vMotion allows live migration of virtual machines between compatible ESXi hosts."
    },
    {
        id: "virt-002",
        type: "true-false",
        category: "Virtualization",
        question: "A VMware snapshot is a replacement for a backup.",
        options: ["True", "False"],
        answer: "False",
        explanation: "Snapshots depend on the underlying virtual disks and are not independent backups."
    },
    {
        id: "virt-003",
        type: "written",
        category: "Virtualization",
        question: "What does VMFS stand for?",
        answers: ["Virtual Machine File System", "Virtual Machine Filesystem"],
        explanation: "VMFS is VMware's clustered file system used for virtual machine storage."
    },
    {
        id: "virt-004",
        type: "flashcard",
        category: "Virtualization",
        question: "What is the difference between VMware HA and DRS?",
        answer: "HA restarts affected virtual machines on surviving hosts following a host failure. DRS balances workloads across hosts to optimise resource utilisation."
    }
];

export default virtualizationQuestions;