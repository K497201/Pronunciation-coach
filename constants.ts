import type { PracticeCategories, InterviewQuestionCategory } from './types';

export const PRACTICE_CATEGORIES: PracticeCategories = {
    "Common Phrases": [
        "How are you doing today?",
        "Can you help me with this?",
        "I'm looking forward to the meeting.",
        "The price of the ticket is twenty dollars.",
        "Where is the nearest train station?",
        "Could you please repeat that?",
        "I would like to order a cup of coffee."
    ],
    "Tongue Twisters": [
        "The quick brown fox jumps over the lazy dog.",
        "She sells seashells by the seashore.",
        "Peter Piper picked a peck of pickled peppers.",
        "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
        "The sixth sick sheikh's sixth sheep's sick.",
        "Red lorry, yellow lorry.",
        "Unique New York, unique New York."
    ],
    "Vowel Practice": [
        "The rain in Spain stays mainly in the plain.",
        "A proper cup of coffee from a proper copper coffee pot.",
        "I saw a kitten eating chicken in the kitchen.",
        "Go slow over the road.",
        "The fat cat sat on the mat."
    ],
    "Consonant Challenge": [
        "He threw three free throws.",
        "World wide web is a complex system of interconnected networks.",
        "Crisp crackers crackle crunchily.",
        "The great Greek grape growers grow great Greek grapes."
    ],
    "Custom Subject": []
};

export const FILLER_WORDS: string[] = [
    'um', 'uh', 'er', 'ah', 'like', 'actually', 'basically', 'seriously', 
    'you know', 'i mean', 'okay', 'so', 'right', 'well'
];

export const INTERVIEW_CATEGORIES: InterviewQuestionCategory = {
    "General / About You": [
        "Tell me about yourself.",
        "What are your biggest strengths?",
        "What are your biggest weaknesses?",
        "Where do you see yourself in five years?",
        "Why are you interested in this role?",
        "Why do you want to leave your current job?"
    ],
    "Behavioral (STAR Method)": [
        "Tell me about a time you had to handle a conflict with a coworker.",
        "Describe a situation where you had to work under pressure to meet a deadline.",
        "Give an example of a time you made a mistake at work and how you handled it.",
        "Tell me about a time you showed leadership skills.",
        "Describe a project you are particularly proud of and your role in it.",
        "Tell me about a time you had to persuade someone to see your point of view."
    ],
    "Closing Questions": [
        "Do you have any questions for me?",
        "What are the next steps in the interview process?",
        "Is there anything else you need from me?"
    ]
};
