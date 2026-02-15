import {PatternMeta} from "@/types/vsrgs.patternMeta";
import {PatternContent} from "@/types/vsrgs.patternContent";

export interface Pattern {
    content: Array<PatternContent>;
    meta: { [name: string]: PatternMeta };
}