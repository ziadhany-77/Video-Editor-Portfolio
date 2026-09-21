import {
  Component,
  OnInit,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WORK_CATEGORIES, getPreviewVideos } from './latest-work.data';
import { WorkCategory, Video } from './latest-work.models';

@Component({
  selector: 'app-latest-work',
  imports: [CommonModule],
  templateUrl: './latest-work.html',
  styleUrl: './latest-work.scss',
})
export class LatestWork implements OnInit {
  // Public data for template
  categories = WORK_CATEGORIES;

  // Platform check for SSR compatibility
  private platformId = inject(PLATFORM_ID);
  private isBrowser: boolean;

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  /**
   * Get preview videos for a category (limited by previewLimit)
   */
  getPreviewVideos(category: WorkCategory): Video[] {
    return getPreviewVideos(category);
  }

  /**
   * Check if category has more videos than the preview limit
   */
  hasMoreVideos(category: WorkCategory): boolean {
    return category.videos.length > category.previewLimit;
  }

  /**
   * Navigate to category page
   */
  navigateToCategory(categoryId: string): void {
    this.router.navigate(['/work', categoryId]);
  }

  /**
   * Extract YouTube video ID from URL and return thumbnail URL
   */
  getYoutubeThumbnail(youtubeUrl: string, fallbackThumbnail: string): string {
    if (!youtubeUrl) {
      return fallbackThumbnail;
    }

    // Extract video ID from various YouTube URL formats
    const videoIdMatch = youtubeUrl.match(/(?:embed\/|v=|vi\/|youtu\.be\/)([^?&\/\s]{11})/);
    
    if (videoIdMatch && videoIdMatch[1]) {
      const videoId = videoIdMatch[1];
      // Use maxresdefault for highest quality, fallback to hqdefault if not available
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }

    return fallbackThumbnail;
  }

  /**
   * Get the aspect ratio class for video cards
   */
  getAspectRatioClass(category: WorkCategory): string {
    // Real estate videos use 16:9, reels and ads use 9:16
    return category.id === 'real-estate' 
      ? 'aspect-16-9' 
      : 'aspect-9-16';
  }

  /**
   * Get the card width class for video cards
   */
  getCardWidthClass(category: WorkCategory): string {
    // Real estate videos are wider
    return category.id === 'real-estate'
      ? 'scroll-card-wide'
      : '';
  }

  /**
   * Manual scroll via the left/right buttons.
   * Scrolls by exactly one card width + gap.
   */
  scrollSlider(sliderId: string, direction: 'left' | 'right'): void {
    if (!this.isBrowser) return;

    const slider = document.getElementById(sliderId);
    if (!slider) return;

    // Detect which card width to use based on the first card's class
    const firstCard = slider.querySelector('.scroll-card') as HTMLElement;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = 24; // matches the 1.5rem gap in SCSS
    const scrollAmount = cardWidth + gap;

    const target = direction === 'left'
      ? Math.max(0, slider.scrollLeft - scrollAmount)
      : slider.scrollLeft + scrollAmount;

    slider.scrollTo({ left: target, behavior: 'smooth' });
  }

  /**
   * Stops the YouTube video inside a modal when it closes.
   * Clears the iframe src to kill audio bleed.
   */
  stopModalVideo(videoId: string): void {
    if (!this.isBrowser) return;

    const modalId = `modal-${videoId}`;
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const iframe = modal.querySelector('iframe');
    if (iframe) {
      const currentSrc = iframe.getAttribute('src') || '';
      // Briefly clear src to stop playback, then restore
      iframe.setAttribute('src', '');
      setTimeout(() => iframe.setAttribute('src', currentSrc), 50);
    }
  }

  /**
   * Get sanitized YouTube URL for iframe
   */
  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
