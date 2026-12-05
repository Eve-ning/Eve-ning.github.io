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
        iconColor: 'event-icon--general',
        color: '#3d6870'
    },
    [EventCategory.VSRG]: {
        icon: 'bi-music-note-list',
        iconColor: 'event-icon--vsrg',
        color: '#668f99'
    },
    [EventCategory.GAME]: {
        icon: 'bi-controller',
        iconColor: 'event-icon--game',
        color: '#9e7b47'
    },
    [EventCategory.PROGRAMMING]: {
        icon: 'bi-code-slash',
        iconColor: 'event-icon--programming',
        color: '#70877a'
    },
    [EventCategory.PROJECT]: {
        icon: 'bi-code-square',
        iconColor: 'event-icon--project',
        color: '#758b91'
    },
    [EventCategory.ACHIEVEMENT]: {
        icon: 'bi-trophy',
        iconColor: 'event-icon--achievement',
        color: '#c9a96e'
    }
};
