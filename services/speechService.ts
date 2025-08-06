// Manually defining types for the Web Speech API as they are not yet part of standard TS libs.
interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
    readonly message: string;
}

interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
    readonly isFinal: boolean;
    readonly [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
}

interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onstart: (() => void) | null;
    onend: (() => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    start(): void;
    stop(): void;
}

interface SpeechRecognitionStatic {
    new(): SpeechRecognition;
}

declare global {
    interface Window {
        SpeechRecognition: SpeechRecognitionStatic;
        webkitSpeechRecognition: SpeechRecognitionStatic;
    }
}

interface SpeechServiceParams {
    onResult: (transcript: string) => void;
    onError: (error: string) => void;
    onEnd: (result: { transcript: string, audioBlob: Blob | null, confidence: number }) => void;
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition: SpeechRecognition | null = null;
let mediaRecorder: MediaRecorder | null = null;
let audioChunks: Blob[] = [];
let audioStream: MediaStream | null = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
}

export const speechService = ({ onResult, onError, onEnd }: SpeechServiceParams) => {
    const start = async () => {
        if (!recognition) {
            throw new Error("Speech Recognition API is not supported in this browser.");
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error("Media Devices API (for recording) is not supported in this browser.");
        }

        // Start Speech Recognition
        recognition.start();

        // Start Media Recorder
        try {
            audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(audioStream);
            audioChunks = [];

            mediaRecorder.addEventListener("dataavailable", event => {
                audioChunks.push(event.data);
            });
            
            mediaRecorder.start();

        } catch (err: any) {
            throw new Error(`Microphone access was denied: ${err.message}`);
        }
    };

    const stop = () => {
        if (recognition) {
            recognition.stop();
        }
        if (mediaRecorder && mediaRecorder.state === "recording") {
            mediaRecorder.stop();
        }
         if (audioStream) {
            audioStream.getTracks().forEach(track => track.stop());
            audioStream = null;
        }
    };
    
    if (recognition) {
        let sessionTranscript = '';
        let finalConfidenceScores: number[] = [];

        recognition.onstart = () => {
            sessionTranscript = '';
            finalConfidenceScores = [];
        };

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    sessionTranscript += event.results[i][0].transcript;
                    finalConfidenceScores.push(event.results[i][0].confidence);
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            onResult(sessionTranscript + interimTranscript);
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            onError(event.error === 'no-speech' ? 'No speech was detected.' : event.error);
            stop();
        };

        recognition.onend = () => {
            const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
            
            // Calculate average confidence, default to 0 if no scores
            const averageConfidence = finalConfidenceScores.length > 0
                ? finalConfidenceScores.reduce((a, b) => a + b, 0) / finalConfidenceScores.length
                : 0;
            
            onEnd({ transcript: sessionTranscript, audioBlob, confidence: averageConfidence });
            
            if (mediaRecorder && mediaRecorder.state === "recording") {
                mediaRecorder.stop();
            }
            if (audioStream) {
                audioStream.getTracks().forEach(track => track.stop());
                audioStream = null;
            }
        };
    }

    return { start, stop };
};