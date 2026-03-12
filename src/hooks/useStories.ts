import { useState, useEffect, useCallback } from 'react';
import type { Story } from '../types';
import { fileToBase64, loadActiveStories, saveStories } from '../utils/storage';

export const useStories = () => {
  const [stories, setStories] = useState<Story[]>([]);

  const refreshStories = useCallback(() => {
    setStories(loadActiveStories());
  }, []);

  // Initialize and poll for active stories
  useEffect(() => {
    refreshStories();

    // Check periodically to gracefully drop expired stories
    const intervalId = setInterval(() => {
      refreshStories();
    }, 60000); // Check every minute

    return () => clearInterval(intervalId);
  }, [refreshStories]);

  const addStory = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      const newStory: Story = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        imageUrlBase64: base64,
        timestamp: Date.now()
      };
      
      setStories((prevStories) => {
        const updatedStories = [...prevStories, newStory];
        saveStories(updatedStories);
        return updatedStories;
      });
    } catch (err) {
      console.error("Failed to add story:", err);
      throw new Error("Failed to process image file.");
    }
  };

  const deleteStory = (id: string) => {
    setStories((prevStories) => {
      const updatedStories = prevStories.filter(s => s.id !== id);
      saveStories(updatedStories);
      return updatedStories;
    });
  };

  return {
    stories,
    addStory,
    deleteStory
  };
};
