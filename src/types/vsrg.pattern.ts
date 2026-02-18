import {PatternContent} from "@/types/vsrg.patternContent";
import {PatternMeta} from "@/types/vsrg.patternMeta";

export interface Pattern {
    content: Array<PatternContent>;
    meta: { [name: string]: PatternMeta };
}