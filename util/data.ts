export const voices = {
  male: { casual: "2BJW5coyhAzSr8STdHbE", formal: "c6SfcYrb2t09NHXiT80T" },
  female: { casual: "ZIlrSGI4jZqobxRKprJz", formal: "sarah" },
};

export interface RecentSession {
  id: string;
  subject: string;
  name: string;
  topic: string;
  duration: number;
  color: string;
}

export const recentSessions: RecentSession[] = [
  {
    id: "1",
    subject: "Science",
    name: "Neural Network of the Brain",
    topic: "Neural Network of the brain",
    duration: 45,
    color: "#E5D0FF",
  },
  {
    id: "2",
    subject: "Math",
    name: "Countsy the Number Wizard",
    topic: "Derivatives & Integrals",
    duration: 30,
    color: "#E5D0FF",
  },
  {
    id: "3",
    subject: "English Literature",
    name: "Verba the Vocabulary Builder",
    topic: "Language",
    duration: 30,
    color: "#E5D0FF",
  },
  {
    id: "4",
    subject: "Code",
    name: "Codey the Logic Hacker",
    topic: "Intro to If-Else Statement",
    duration: 45,
    color: "#FFC8E4",
  },
  {
    id: "5",
    subject: "History",
    name: "Meno, the Memory Keeper",
    topic: "World Wars: Causes & Consequences",
    duration: 15,
    color: "#FFECC8",
  },
  {
    id: "6",
    subject: "Economics",
    name: "The Market Maestro",
    topic: "The Basics of Supply & Demand",
    duration: 10,
    color: "#C8FFDF",
  },
];

export interface LessonImage {
  subject: string;
  icon: string;
}

export const lessonImages: LessonImage[] = [
  { subject: "Science", icon: "flask" },
  { subject: "Math", icon: "calculator" },
  { subject: "English Literature", icon: "book" },
  { subject: "Code", icon: "code" },
  { subject: "History", icon: "landmark" },
  { subject: "Economics", icon: "coins" },
];

export type SubjectColors = Record<string, string>;
export const subjectColors: SubjectColors = {
  Science: "#E5D0FF",
  Math: "#E5D0FF",
  "English Literature": "#E5D0FF",
  Code: "#FFC8E4",
  History: "#FFECC8",
  Economics: "#C8FFDF",
};
