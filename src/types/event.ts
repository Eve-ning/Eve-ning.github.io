export enum EventCategory {
    GENERAL = 'general',
    VSRG = 'vsrg',
    GAME = 'game',
    PROGRAMMING = 'programming',
    PROJECT = 'project',
    ACHIEVEMENT = 'achievement'
}

export interface TechnologyGroup {
    label: string;
    items: string[];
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
    disciplines?: string[];
    languages?: string[];
    technologyGroups?: TechnologyGroup[];
}

export interface CategoryConfig {
    icon: string;
    iconColor: string;
    blogLabel: string;
    filterLabel: string;
}

export const CATEGORY_CONFIGS: Record<EventCategory, CategoryConfig> = {
    [EventCategory.GENERAL]: {
        icon: 'bi-calendar-event',
        iconColor: 'event-icon--general',
        blogLabel: 'Writing',
        filterLabel: 'General'
    },
    [EventCategory.VSRG]: {
        icon: 'bi-music-note-list',
        iconColor: 'event-icon--vsrg',
        blogLabel: 'VSRG',
        filterLabel: 'VSRG'
    },
    [EventCategory.GAME]: {
        icon: 'bi-controller',
        iconColor: 'event-icon--game',
        blogLabel: 'Gaming',
        filterLabel: 'Games'
    },
    [EventCategory.PROGRAMMING]: {
        icon: 'bi-code-slash',
        iconColor: 'event-icon--programming',
        blogLabel: 'Programming',
        filterLabel: 'Programming'
    },
    [EventCategory.PROJECT]: {
        icon: 'bi-code-square',
        iconColor: 'event-icon--project',
        blogLabel: 'Project',
        filterLabel: 'Projects'
    },
    [EventCategory.ACHIEVEMENT]: {
        icon: 'bi-trophy',
        iconColor: 'event-icon--achievement',
        blogLabel: 'Achievement',
        filterLabel: 'Achievements'
    }
};
