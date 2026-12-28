import type {TechnologyGroup} from "../types/event";

export function validateProjectMetadata(
    metadata: Record<string, unknown>,
    options: {allowProjectMetadata: boolean; requireComplete?: boolean},
): {
    errors: string[];
    disciplines?: string[];
    languages?: string[];
    technologyGroups?: TechnologyGroup[];
};
