export enum EventCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export interface EventItem {
    icon?: string; // Optional: will be derived from category if not provided
    iconColor?: string; // Optional: will be derived from category if not provided
    title: string;
    description?: string;
    link?: string;
    linkText?: string;
    date?: string;
    category: EventCategory;
}

export interface CategoryConfig {
    icon: string;
    iconColor: string;
}

export const CATEGORY_CONFIGS: Record<EventCategory, CategoryConfig> = {
    [EventCategory.GENERAL]: {
        icon: 'bi-calendar-event',
        iconColor: 'text-info'
    },
    [EventCategory.VSRG]: {
        icon: 'bi-controller',
        iconColor: 'text-primary'
    },
    [EventCategory.PROJECT]: {
        icon: 'bi-code-square',
        iconColor: 'text-secondary'
    },
    [EventCategory.ACHIEVEMENT]: {
        icon: 'bi-trophy',
        iconColor: 'text-warning'
    }
};

