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
        youtubeUrl: 'https://www.youtube.com/embed/2YV6RTy_K5Q',
        thumbnail: '',
        duration: '0:15'
      },
      {
        id: 'reel-2',
        title: 'Reel 2',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/hvPGYXzgkl0',
        thumbnail: '',
        duration: '0:30'
      },
      {
        id: 'reel-3',
        title: 'Reel 3',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/h6D8ftP9UMA',
        thumbnail: '',
        duration: '0:22'
      },
      {
        id: 'reel-4',
        title: 'Reel 4',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/M84mTcbv7r4',
        thumbnail: '',
        duration: '0:18'
      },
      {
        id: 'reel-5',
        title: 'Reel 5',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/I50IHWSihAo',
        thumbnail: '',
        duration: '0:25'
      },
      {
        id: 'reel-6',
        title: 'Reel 6',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/-n-nlIby7jc',
        thumbnail: '',
        duration: '0:20'
      },
      {
        id: 'reel-7',
        title: 'Reel 7',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/hDu6Uum6Mfk',
        thumbnail: '',
        duration: '0:28'
      },
      {
        id: 'reel-8',
        title: 'Reel 8',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/paTgphbksz0',
        thumbnail: '',
        duration: '0:19'
      },
      {
        id: 'reel-9',
        title: 'Reel 9',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/elKnNDl3Gfw',
        thumbnail: '',
        duration: '0:24'
      },
      {
        id: 'reel-10',
        title: 'Reel 10',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/ZnFqnd0bU9k',
        thumbnail: '',
        duration: '0:21'
      },
      {
        id: 'reel-11',
        title: 'Reel 11',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/4VfqqkbTC6Y',
        thumbnail: '',
        duration: '0:26'
      },
      {
        id: 'reel-12',
        title: 'Reel 12',
        description: 'Short Form Content',
        youtubeUrl: 'https://www.youtube.com/embed/RF31yp-N9PA',
        thumbnail: '',
        duration: '0:23'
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
        youtubeUrl: 'https://www.youtube.com/embed/HRbPjnQttAQ',
        thumbnail: '',
        duration: '0:30'
      },
      {
        id: 'ad-2',
        title: 'Promo Video 1',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/KjCu13ZLDW4',
        thumbnail: '',
        duration: '0:45'
      },
      {
        id: 'ad-3',
        title: 'Ad Campaign 2',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/siiiUQhnkfU',
        thumbnail: '',
        duration: '0:35'
      },
      {
        id: 'ad-4',
        title: 'Promo Video 2',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/F9jLmHHrNFc',
        thumbnail: '',
        duration: '0:40'
      },
      {
        id: 'ad-5',
        title: 'Ad Campaign 3',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/9LAQHDH9DYI',
        thumbnail: '',
        duration: '0:50'
      },
      {
        id: 'ad-6',
        title: 'Promo Video 3',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/QQ3dRClyHUY',
        thumbnail: '',
        duration: '0:38'
      },
      {
        id: 'ad-7',
        title: 'Ad Campaign 4',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/sqYBeTfU7pE',
        thumbnail: '',
        duration: '0:42'
      },
      {
        id: 'ad-8',
        title: 'Promo Video 4',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/UgNyXbYLmrg',
        thumbnail: '',
        duration: '0:36'
      },
      {
        id: 'ad-9',
        title: 'Ad Campaign 5',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/SHLg_hRQgsA',
        thumbnail: '',
        duration: '0:44'
      },
      {
        id: 'ad-10',
        title: 'Promo Video 5',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/f0SPvs9Eyd4',
        thumbnail: '',
        duration: '0:32'
      },
      {
        id: 'ad-11',
        title: 'Ad Campaign 6',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/c49V_T8b5tc',
        thumbnail: '',
        duration: '0:48'
      },
      {
        id: 'ad-12',
        title: 'Promo Video 6',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/1T3L3ujcV64',
        thumbnail: '',
        duration: '0:34'
      },
      {
        id: 'ad-13',
        title: 'Ad Campaign 7',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/R7B6GK4M-Y4',
        thumbnail: '',
        duration: '0:46'
      },
      {
        id: 'ad-14',
        title: 'Promo Video 7',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/_I4swXQZBB4',
        thumbnail: '',
        duration: '0:39'
      },
      {
        id: 'ad-15',
        title: 'Ad Campaign 8',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/cGlPNcb-Qa8',
        thumbnail: '',
        duration: '0:41'
      },
      {
        id: 'ad-16',
        title: 'Promo Video 8',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/itaIgddOFPQ',
        thumbnail: '',
        duration: '0:37'
      },
      {
        id: 'ad-17',
        title: 'Ad Campaign 9',
        description: 'Advertisement',
        youtubeUrl: 'https://www.youtube.com/embed/mjj2KC_XCS4',
        thumbnail: '',
        duration: '0:43'
      },
      {
        id: 'ad-18',
        title: 'Promo Video 9',
        description: 'Promotional Content',
        youtubeUrl: 'https://www.youtube.com/embed/z1-tqE7TYOk',
        thumbnail: '',
        duration: '0:33'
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
