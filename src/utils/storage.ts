import type { Story } from '../types';

const STORAGE_KEY = 'stories_feature';
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const loadActiveStories = (): Story[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    const now = Date.now();
    const allStories: Story[] = JSON.parse(stored);
    
    // Keep stories newer than 24 hours
    const activeStories = allStories.filter(
      story => now - story.timestamp < TWENTY_FOUR_HOURS_MS
    );

    // If we cleaned up any out of date stories, sync local storage
    if (activeStories.length !== allStories.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activeStories));
    }

    return activeStories;
  } catch (err) {
    console.error("Error parsing stored stories:", err);
    return [];
  }
};

export const saveStories = (stories: Story[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
};
