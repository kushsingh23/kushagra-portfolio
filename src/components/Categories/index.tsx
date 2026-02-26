import { useState, useRef } from 'react';
import { categories, Category, VideoItem } from '../../content';
import { CategoryPanels } from './CategoryPanels';
import { StagePlayer } from './StagePlayer';
import { VideoStrip } from './VideoStrip';
import { ToolsTicker } from './ToolsTicker';

export function Categories() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [lockedCategoryKey, setLockedCategoryKey] = useState<string | null>(null);
  const [isHoveringSection, setIsHoveringSection] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleCategoryHover = (category: Category) => {
    if (lockedCategoryKey !== null) return;
    setActiveCategory(category);
    if (!activeVideo || !category.items.find((i) => i.id === activeVideo.id)) {
      setActiveVideo(category.items[0]);
    }
  };

  const handleCategoryClick = (category: Category) => {
    if (lockedCategoryKey === category.key) {
      setLockedCategoryKey(null); // Unlock
    } else {
      setLockedCategoryKey(category.key); // Switch lock
      setActiveCategory(category);
      setActiveVideo(category.items[0]);
    }
  };

  const handleVideoHover = (video: VideoItem) => {
    setActiveVideo(video);
  };

  const handleMouseLeave = () => {
    setIsHoveringSection(false);
  };

  const handleMouseEnter = () => {
    setIsHoveringSection(true);
  };

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="scroll-snap-section h-screen w-full flex items-center justify-center relative px-6 md:px-12 lg:px-24 py-24 overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* IMPORTANT: 2-row grid => Row1 takes remaining space, Row2 is tools */}
      <div className="w-full max-w-7xl h-full grid grid-rows-[1fr_auto] gap-8">
        {/* Row 1: Panels + Stage + Strip */}
        <div className="w-full min-h-0 grid items-center gap-x-8 gap-y-8 lg:gap-y-0 lg:grid-cols-[260px_1fr_220px]">
          {/* Panels */}
          <div className="w-full h-auto lg:h-full flex flex-col justify-center min-h-0">
            <CategoryPanels
              categories={categories}
              activeCategory={activeCategory}
              lockedCategoryKey={lockedCategoryKey}
              onHover={handleCategoryHover}
              onClick={handleCategoryClick}
            />
          </div>

          {/* Stage */}
          <div className="w-full lg:h-full min-h-0 min-w-0 flex items-center justify-center mt-8 lg:mt-0">
            <StagePlayer activeVideo={activeVideo} isPlaying={isHoveringSection && activeCategory !== null} />
          </div>

          {/* Strip */}
          <div className="hidden lg:flex w-full h-full min-h-0 min-w-0 flex-col justify-center">
            <VideoStrip
              category={activeCategory}
              activeVideo={activeVideo}
              onHover={handleVideoHover}
              isActive={isHoveringSection}
            />
          </div>
        </div>

        {/* Row 2: Tools ticker (NEVER overlay) */}
        <div className="w-full overflow-hidden">
          <ToolsTicker />
        </div>
      </div>
    </section>
  );
}
