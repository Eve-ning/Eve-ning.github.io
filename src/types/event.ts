export enum EventCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export interface EventItem {
    icon: string;
    iconColor: string;
    title: string;
    description: string;
    link: string;
    linkText: string;
    date: string;
    category: EventCategory;
}
