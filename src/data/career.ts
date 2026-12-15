export interface CareerRole {
    title: string;
    period: string;
}

export interface CareerExperience {
    employer: string;
    location: string;
    roles: CareerRole[];
    tags: string[];
    summary: string;
    projectLink?: string;
}

export const CAREER: CareerExperience[] = [
    {
        employer: "Keysight Technologies",
        location: "Singapore",
        roles: [
            {
                title: "Quantum Software Engineer 2",
                period: "Oct 2024 - Present · Full-time",
            },
        ],
        tags: ["Quantum Computing", "Python", "C#", "Quantum Control", "Compiler Engineering", "SDK Design"],
        summary: "Build high-performance Python and C# quantum-control stacks for deployments scaling to 1,000-qubit systems. Re-architected a circuit compiler from Python to C#, cutting compile times by more than 1,000x and expanding support for complex quantum workflows. Also design the researcher-facing Python SDK and experiment workflows for running experiments on quantum-control hardware.",
    },
    {
        employer: "Nanyang Technological University Singapore",
        location: "Singapore",
        roles: [
            {
                title: "Lead Machine Learning Engineer",
                period: "Aug 2023 - Oct 2024 · Full-time",
            },
            {
                title: "Research Assistant",
                period: "Jul 2021 - Jun 2023 · Part-time",
            },
        ],
        tags: ["Machine Learning", "Google Cloud", "Computer Vision", "PyTorch", "LiDAR"],
        summary: "Combined research and engineering work on FRModel: an end-to-end Google Cloud machine-learning workflow that processes drone LiDAR scans to track canopy growth and species diversity in regenerating secondary forests. The work helps ecologists assess native-species recovery and target enrichment planting where regeneration stalls.",
        projectLink: "https://github.com/Eve-ning/FRModel",
    },
];
