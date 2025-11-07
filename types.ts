export enum AiTool {
    INSPIRATION = 'INSPIRATION',
    QUICK_EDIT = 'QUICK_EDIT',
    DEEP_DIVE = 'DEEP_DIVE',
}

export interface WebSource {
    uri: string;
    title: string;
}

export interface GroundingChunk {
    web: WebSource;
}

export interface GroundingMetadata {
    groundingChunks?: GroundingChunk[];
}
