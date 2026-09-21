/**
 * Represents a single video work item
 */
export interface Video {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  thumbnail: string;
  duration: string;
}

/**
 * Represents a work category with its videos
 */
export interface WorkCategory {
  id: string;
  name: string;
  previewLimit: number;
  videos: Video[];
}
