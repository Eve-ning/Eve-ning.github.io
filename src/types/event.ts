export enum EventCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    GAME = 'game',
    PROGRAMMING = 'programming',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export const PROJECT_STACK_LAYERS = ['interface', 'application', 'data-ml', 'cloud'] as const;
export type ProjectStackLayer = typeof PROJECT_STACK_LAYERS[number];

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
    stackLayers?: ProjectStackLayer[];
}

export interface CategoryConfig {
    icon: string;
    iconColor: string;
}

export const CATEGORY_CONFIGS: Record<EventCategory, CategoryConfig> = {
    [EventCategory.GENERAL]: {
        icon: 'bi-calendar-event',
        iconColor: 'event-icon--general'
    },
    [EventCategory.VSRG]: {
        icon: 'bi-music-note-list',
        iconColor: 'event-icon--vsrg'
    },
    [EventCategory.GAME]: {
        icon: 'bi-controller',
        iconColor: 'event-icon--game'
    },
    [EventCategory.PROGRAMMING]: {
        icon: 'bi-code-slash',
        iconColor: 'event-icon--programming'
    },
    [EventCategory.PROJECT]: {
        icon: 'bi-code-square',
        iconColor: 'event-icon--project'
    },
    [EventCategory.ACHIEVEMENT]: {
        icon: 'bi-trophy',
        iconColor: 'event-icon--achievement'
    }
};
