import { WorkCategory } from './latest-work.models';

/**
 * Centralized portfolio data source.
 * To add a new video: add it to the appropriate category's videos array.
 * To add a new category: add a new WorkCategory object.
 */
export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: 'real-estate',
    name: 'Real Estate',
    previewLimit: 5,
    videos: [
      {
        id: 're-1',
        title: 'Real Estate Video 1',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/jtesxDCCJJI',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '3:45'
      },
      {
        id: 're-2',
        title: 'Real Estate Video 2',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/hpc_nBic-ig',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '2:30'
      },
      {
        id: 're-3',
        title: 'Real Estate Video 3',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/BQbB2H95kkw',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '4:15'
      },
      {
        id: 're-4',
        title: 'Real Estate Video 4',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/ikKz-WQSv8g',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '5:20'
      },
      {
        id: 're-5',
        title: 'Real Estate Video 5',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/ogWIaDOJT4c',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '3:00'
      },
      {
        id: 're-6',
        title: 'Real Estate Video 6',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/87KnJpylTng',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '2:45'
      },
      {
        id: 're-7',
        title: 'Real Estate Video 7',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/9fSoqDRY2bY',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '3:30'
      },
      {
        id: 're-8',
        title: 'Real Estate Video 8',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/Ik5ik4EJ10E',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '4:00'
      },
      {
        id: 're-9',
        title: 'Real Estate Video 9',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/QyRiXYnrpQU',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '3:15'
      },
      {
        id: 're-10',
        title: 'Real Estate Video 10',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/Syqg4nKMC5U',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '2:50'
      },
      {
        id: 're-11',
        title: 'Real Estate Video 11',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/1XFuboH4ulo',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '3:40'
      },
      {
        id: 're-12',
        title: 'Real Estate Video 12',
        description: 'Property Showcase',
        youtubeUrl: 'https://www.youtube.com/embed/C5bx3uVrO54',
        thumbnail: 'assets/images/realestate.jpeg',
        duration: '4:10'
      }
    ]
  },
  {
    id: 'reels',
    name: 'Reels',
    previewLimit: 5,
    videos: [
      {
        id: 'reel-1',
        title: 'Reel 1',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-1-thumb.jpg',
        duration: '0:15'
      },
      {
        id: 'reel-2',
        title: 'Reel 2',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-2-thumb.jpg',
        duration: '0:30'
      },
      {
        id: 'reel-3',
        title: 'Reel 3',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-3-thumb.jpg',
        duration: '0:22'
      },
      {
        id: 'reel-4',
        title: 'Reel 4',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-1-thumb.jpg',
        duration: '0:18'
      },
      {
        id: 'reel-5',
        title: 'Reel 5',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-2-thumb.jpg',
        duration: '0:25'
      },
      {
        id: 'reel-6',
        title: 'Reel 6',
        description: 'Short Form Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-3-thumb.jpg',
        duration: '0:20'
      }
    ]
  },
  {
    id: 'ads-promos',
    name: 'Ads - Promos',
    previewLimit: 5,
    videos: [
      {
        id: 'ad-1',
        title: 'Ad Campaign 1',
        description: 'Advertisement',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-1-thumb.jpg',
        duration: '0:30'
      },
      {
        id: 'ad-2',
        title: 'Promo Video 1',
        description: 'Promotional Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-2-thumb.jpg',
        duration: '0:45'
      },
      {
        id: 'ad-3',
        title: 'Ad Campaign 2',
        description: 'Advertisement',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-3-thumb.jpg',
        duration: '0:35'
      },
      {
        id: 'ad-4',
        title: 'Promo Video 2',
        description: 'Promotional Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-1-thumb.jpg',
        duration: '0:40'
      },
      {
        id: 'ad-5',
        title: 'Ad Campaign 3',
        description: 'Advertisement',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-2-thumb.jpg',
        duration: '0:50'
      },
      {
        id: 'ad-6',
        title: 'Promo Video 3',
        description: 'Promotional Content',
        youtubeUrl: '',
        thumbnail: 'assets/images/ugc-reel-3-thumb.jpg',
        duration: '0:38'
      }
    ]
  }
];

/**
 * Helper function to get a category by ID
 */
export function getCategoryById(id: string): WorkCategory | undefined {
  return WORK_CATEGORIES.find(cat => cat.id === id);
}

/**
 * Helper function to get preview videos for a category
 */
export function getPreviewVideos(category: WorkCategory) {
  return category.videos.slice(0, category.previewLimit);
}
