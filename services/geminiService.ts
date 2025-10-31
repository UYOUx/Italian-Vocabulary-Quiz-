
import { GoogleGenAI, Type, Modality } from '@google/genai';
import { QuizQuestion } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateQuizQuestions(): Promise<QuizQuestion[]> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Generate a 10-question vocabulary quiz for an English speaker learning Italian. Each question should have an English word, four Italian multiple-choice options (one of which must be the correct translation), and specify the correct Italian word. The options should be plausible but incorrect alternatives.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            description: 'An array of 10 quiz questions.',
            items: {
              type: Type.OBJECT,
              properties: {
                englishWord: {
                  type: Type.STRING,
                  description: 'The English word to be translated.',
                },
                options: {
                  type: Type.ARRAY,
                  description: 'An array of four Italian words as options.',
                  items: { type: Type.STRING },
                },
                correctItalianWord: {
                  type: Type.STRING,
                  description: 'The correct Italian translation, which must be one of the options.',
                },
              },
              required: ['englishWord', 'options', 'correctItalianWord'],
            },
          },
        },
        required: ['questions'],
      },
    },
  });

  const jsonResponse = JSON.parse(response.text);
  return jsonResponse.questions;
}

export async function generateAudio(text: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' }, // A pleasant, clear voice
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('No audio data received from API.');
  }
  return base64Audio;
}
