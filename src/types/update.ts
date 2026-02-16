export enum UpdateCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export interface Update {
    href: string;
    title: string;
    date: string;
    category: UpdateCategory;
}