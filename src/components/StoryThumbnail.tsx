import React, { useRef } from 'react';
import type { ChangeEvent } from 'react';
import { Plus } from 'lucide-react';
import type { Story } from '../types';

interface AddStoryThumbnailProps {
  onAdd: (file: File) => void;
}

export const AddStoryThumbnail: React.FC<AddStoryThumbnailProps> = ({ onAdd }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onAdd(e.target.files[0]);
    }
    // reset input so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex-shrink-0 snap-center flex flex-col items-center gap-1">
      <div 
        onClick={handleClick}
        className="relative w-16 h-16 rounded-full flex items-center justify-center cursor-pointer overflow-hidden transition-transform hover:scale-105 border-2 border-dashed border-neutral-600 hover:border-neutral-400 bg-neutral-800"
      >
        <Plus className="w-8 h-8 text-neutral-400" />
      </div>
      <span className="text-[10px] text-neutral-400 mt-1 font-medium uppercase tracking-wider">Your Story</span>
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />
    </div>
  );
};

interface StoryThumbnailProps {
  story: Story;
  onClick: () => void;
  index: number;
}

export const StoryThumbnail: React.FC<StoryThumbnailProps> = ({ story, onClick, index }) => {
  return (
    <div className="flex-shrink-0 snap-center flex flex-col items-center gap-1 group">
      <div 
        onClick={onClick}
        className="relative w-16 h-16 rounded-full p-[2px] cursor-pointer transition-transform hover:scale-105 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500"
      >
        <div className="w-full h-full rounded-full border-2 border-black overflow-hidden object-cover">
          <img 
            src={story.imageUrlBase64} 
            alt={`Story ${index}`} 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>
      <span className="text-[10px] text-neutral-300 mt-1 font-medium truncate w-16 text-center shadow-sm">
        {new Date(story.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  );
};
