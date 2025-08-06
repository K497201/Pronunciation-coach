export interface PhonemeError {
    phoneme: string;
    issue: string;
}

export interface PronunciationError {
    word: string;
    phoneticSpelling: string;
    issue: string;
    suggestion: string;
    phonemeErrors: PhonemeError[];
}

export interface GrammarError {
    incorrectPhrase: string;
    correction: string;
    explanation: string;
}

export interface PronunciationFeedback {
    overallScore: number;
    overallFeedback: string;
    rhythmAndIntonation: string;
    errors: PronunciationError[];
    wordsPerMinute: number;
    fillerWords: {
        word: string;
        count: number;
    }[];
    transcriptionConfidence: number;
    grammarFeedback?: {
        correctedText: string;
        errors: GrammarError[];
    } | null;
}

// The part of the feedback that comes from the AI
export type AiFeedback = Omit<PronunciationFeedback, 'wordsPerMinute' | 'fillerWords' | 'transcriptionConfidence'>;


export interface Session {
    id: number;
    date: string;
    score: number;
    wpm: number;
    sentence: string;
    transcript: string;
}

export type PracticeCategories = {
    [key: string]: string[];
};

export interface GrammarAnalysisResult {
    correctedText: string;
    errors: GrammarError[];
    readabilityScore: number;
    readabilityAnalysis: string;
    toneAnalysis: string;
    clarityConcisenessFeedback: string;
}

// --- INTERVIEW PREP TYPES ---
export type InterviewQuestionCategory = {
    [key: string]: string[];
};

export interface InterviewContentFeedback {
    overallSummary: string;
    clarityAndStructure: string;
    relevanceToQuestion: string;
    impactAndExamples: string;
    starMethodFeedback: string | null;
    suggestedAnswer: string;
}

export interface InterviewAnalysisResult {
    contentFeedback: InterviewContentFeedback;
    pronunciationFeedback: AiFeedback;
}