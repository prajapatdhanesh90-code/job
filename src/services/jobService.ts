import { GoogleGenAI, Type } from "@google/genai";
import { Job } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechFlow',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹25L - ₹35L',
    description: 'We are looking for a React expert to help us build the future of project management.',
    postedAt: '2 days ago',
    logoColor: 'bg-blue-500',
    skills: ['React', 'TypeScript', 'Tailwind']
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'CreativeBox',
    location: 'Remote',
    type: 'Full-time',
    salary: '₹15L - ₹22L',
    description: 'Join our design team to create beautiful user experiences for global clients.',
    postedAt: '4 hours ago',
    logoColor: 'bg-orange-500',
    skills: ['Figma', 'UI/UX', 'Prototyping']
  },
  {
    id: '3',
    title: 'Backend Engineer (Node.js)',
    company: 'ScaleUp',
    location: 'Mumbai, India',
    type: 'Contract',
    salary: '₹1200/hr',
    description: 'Help us scale our backend infrastructure using Node.js and AWS.',
    postedAt: '1 day ago',
    logoColor: 'bg-green-500',
    skills: ['Node.js', 'AWS', 'PostgreSQL']
  },
  {
    id: '4',
    title: 'Mobile App Developer',
    company: 'AppMaster',
    location: 'Delhi, India',
    type: 'Full-time',
    salary: '₹18L - ₹25L',
    description: 'Build native-like experiences using React Native and Flutter.',
    postedAt: '3 days ago',
    logoColor: 'bg-purple-500',
    skills: ['React Native', 'Mobile', 'Firebase']
  }
];

export async function getRecommendedJobs(userSkills: string[]): Promise<string[]> {
  if (!process.env.GEMINI_API_KEY) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on these skills: ${userSkills.join(', ')}, recommend 3-5 job titles that would be a good fit. Return as a JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {
    console.error("Gemini Error:", error);
  }
  return [];
}

export async function summarizeJobDescription(description: string): Promise<string> {
  if (!process.env.GEMINI_API_KEY) return description;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize this job description into 2 short, punchy sentences: ${description}`,
    });
    return response.text || description;
  } catch (error) {
    console.error("Gemini Error:", error);
    return description;
  }
}
