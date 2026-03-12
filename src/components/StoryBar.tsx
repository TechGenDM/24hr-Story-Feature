import React, { useState } from 'react';
import { useStories } from '../hooks/useStories';
import { StoryThumbnail, AddStoryThumbnail } from './StoryThumbnail';
import { StoryViewer } from './StoryViewer';

export const StoryBar: React.FC = () => {
  const { stories, addStory, deleteStory } = useStories();
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const handleAddStory = async (file: File) => {
    try {
      await addStory(file);
    } catch (err) {
      alert("Failed to read image file.");
    }
  };

  return (
    <div className="w-full bg-black border-b border-neutral-800 shadow-sm relative">
      <div className="max-w-4xl mx-auto flex gap-6 overflow-x-auto px-4 py-5 scrollbar-hide snap-x">
        <AddStoryThumbnail onAdd={handleAddStory} />
        
        {stories.map((story, index) => (
          <StoryThumbnail 
            key={story.id} 
            story={story} 
            index={index} 
            onClick={() => setViewerIndex(index)} 
          />
        ))}
      </div>

      {viewerIndex !== null && (
        <StoryViewer 
          stories={stories} 
          initialIndex={viewerIndex} 
          onClose={() => setViewerIndex(null)}
          onDelete={deleteStory}
        />
      )}
    </div>
  );
};
