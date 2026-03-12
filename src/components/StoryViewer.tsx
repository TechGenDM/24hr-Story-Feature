import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import type { Story } from '../types';

interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export const StoryViewer: React.FC<StoryViewerProps> = ({ 
  stories, 
  initialIndex, 
  onClose,
  onDelete
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);

  // Time limit for viewing a single story automatically (e.g., 5s)
  const STORY_DURATION_MS = 5000;

  useEffect(() => {
    // Reset progress when index changes
    setProgress(0);

    const intervalId = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(intervalId);
          handleNext();
          return 100;
        }
        return prev + (100 / (STORY_DURATION_MS / 50));
      });
    }, 50);

    return () => clearInterval(intervalId);
  }, [currentIndex, stories.length]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onClose(); // Last story finished, close modal
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      setProgress(0); // If first, just reset progress
    }
  };

  const handleDeleteCurrent = () => {
    const storyId = stories[currentIndex].id;
    onDelete(storyId);
    
    // If it was the last or only story, we might need to adjust or close
    if (stories.length === 1) {
      onClose();
    } else if (currentIndex === stories.length - 1) {
      // It was the last one, go back
      setCurrentIndex(prev => prev - 1);
    }
  };

  if(!stories || stories.length === 0) return null;

  const currentStory = stories[currentIndex];
  
  // Calculate remaining time for the 24 hour limit badge
  const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
  const msElapsed = Date.now() - currentStory.timestamp;
  const msRemaining = Math.max(0, TWENTY_FOUR_HOURS_MS - msElapsed);
  const hrsRemaining = Math.floor(msRemaining / (1000 * 60 * 60));

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center animate-in fade-in duration-200 backdrop-blur-sm sm:p-4">
      {/* Container forcing 9:16 aspect ratio */}
      <div className="relative aspect-[9/16] w-full max-w-sm sm:max-h-[90vh] bg-neutral-900 shadow-2xl overflow-hidden sm:rounded-2xl flex flex-col items-center group">
        
        {/* Progress Bars Container inside the 9:16 viewer container */}
        <div className="absolute top-2 left-0 right-0 px-3 z-50 flex gap-1 w-full">
        {stories.map((s, idx) => (
          <div key={s.id} className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-white transition-all duration-75 ease-linear ${idx < currentIndex ? 'w-full' : idx === currentIndex ? '' : 'w-0'}`}
              style={{ width: idx === currentIndex ? `${progress}%` : undefined }}
            />
          </div>
        ))}
      </div>

        {/* Header Info inside the 9:16 container */}
        <div className="absolute top-6 w-full flex justify-between items-center px-4 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 shadow-sm text-xs font-medium text-white shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            <span className="opacity-80">Expires in </span>{hrsRemaining}h
          </div>
        </div>
        <div className="flex gap-4 items-center">
            <button 
            onClick={(e) => { e.stopPropagation(); handleDeleteCurrent(); }}
            className="text-white/80 hover:text-white bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/20 transition-all hover:bg-black/60 shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/20 transition-all hover:bg-black/60 shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

        {/* Main Image content filling the 9:16 bounds */}
        <img 
          src={currentStory.imageUrlBase64} 
          alt="Story Fullscreen" 
          className="w-full h-full object-cover pointer-events-none"
        />

        {/* Left Click Zone */}
        <div 
          onClick={handlePrev} 
          className="absolute inset-y-0 left-0 w-1/3 cursor-pointer z-40 group-hover:bg-gradient-to-r from-black/20 to-transparent transition-all flex items-center pl-2 opacity-0 md:opacity-100 hover:opacity-100"
        >
            <div className="bg-black/30 p-2 rounded-full backdrop-blur-sm text-white/50 hover:text-white border border-transparent hover:border-white/20 transition-all transform hover:scale-110">
                <ChevronLeft className="w-6 h-6"/>
            </div>
        </div>

        {/* Right Click Zone */}
        <div 
          onClick={handleNext} 
          className="absolute inset-y-0 right-0 w-2/3 cursor-pointer z-40 group-hover:bg-gradient-to-l from-black/20 to-transparent transition-all flex items-center justify-end pr-2 opacity-0 md:opacity-100 hover:opacity-100"
        >
             <div className="bg-black/30 p-2 rounded-full backdrop-blur-sm text-white/50 hover:text-white border border-transparent hover:border-white/20 transition-all transform hover:scale-110">
                <ChevronRight className="w-6 h-6"/>
            </div>
        </div>
      </div>
    </div>
  );
};
