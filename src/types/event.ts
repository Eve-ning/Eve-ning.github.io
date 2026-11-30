export enum EventCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    GAME = 'game',
    PROGRAMMING = 'programming',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export interface EventItem {
    id: string;
    icon?: string; // Optional: will be derived from category if not provided
    iconColor?: string; // Optional: will be derived from category if not provided
    title: string;
    descriptionHtml?: string;
    link?: string;
    linkText?: string;
    date?: string;
    category: EventCategory;
}

export interface CategoryConfig {
    icon: string;
    iconColor: string;
    color: string; // Hex color for accents
}

export const CATEGORY_CONFIGS: Record<EventCategory, CategoryConfig> = {
    [EventCategory.GENERAL]: {
        icon: 'bi-calendar-event',
        iconColor: 'text-info',
        color: '#0dcaf0'
    },
    [EventCategory.VSRG]: {
        icon: 'bi-music-note-list',
        iconColor: 'text-primary',
        color: '#0d6efd'
    },
    [EventCategory.GAME]: {
        icon: 'bi-controller',
        iconColor: 'text-primary',
        color: '#0d6efd'
    },
    [EventCategory.PROGRAMMING]: {
        icon: 'bi-code-slash',
        iconColor: 'text-success',
        color: '#198754'
    },
    [EventCategory.PROJECT]: {
        icon: 'bi-code-square',
        iconColor: 'text-secondary',
        color: '#6c757d'
    },
    [EventCategory.ACHIEVEMENT]: {
        icon: 'bi-trophy',
        iconColor: 'text-warning',
        color: '#ffc107'
    }
};
