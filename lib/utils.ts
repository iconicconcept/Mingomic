import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { subjectColors, voices } from "../util/data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getSubjectColor = (subject: string) => {
  return subjectColors[subject as keyof typeof subjectColors];
};
