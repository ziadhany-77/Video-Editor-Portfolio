import {
  Component,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common'; // You can remove isPlatformBrowser if unused
import { Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WORK_CATEGORIES } from './latest-work.data'; // Removed unused getPreviewVideos import
import { WorkCategory, Video } from './latest-work.models';

@Component({
  selector: 'app-latest-work',
  standalone: true,
  imports: [CommonModule], // 👈 ADD THIS LINE
  templateUrl: './latest-work.html',
  styleUrl: './latest-work.scss',
})
export class LatestWork {
  categories: WorkCategory[] = WORK_CATEGORIES;

  // Single Modal State
  activeVideo: Video | null = null;
  activeCategory: WorkCategory | null = null;
  safeVideoUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer, private router: Router) {}

  // ngOnInit(): void {
  //   // Pre-sanitize URLs to avoid calling DomSanitizer in the template loop
  //   this.categories.forEach(cat => {
  //     cat.videos.forEach(video => {
  //       (video as any).safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(video.youtubeUrl);
  //     });
  //   });
  // }

  // --- Helper Methods for Template ---

  getPreviewVideos(category: WorkCategory): Video[] {
    return category.videos.slice(0, category.previewLimit);
  }

  hasMoreVideos(category: WorkCategory): boolean {
    return category.videos.length > category.previewLimit;
  }

  getCardWidthClass(category: WorkCategory): string {
    // Reels are narrower, others are wider
    return category.id === 'reels' ? 'scroll-card-narrow' : 'scroll-card-wide';
  }

  getAspectRatioClass(category: WorkCategory): string {
    return category.id === 'reels' ? 'aspect-9-16' : 'aspect-16-9';
  }

  getYoutubeThumbnail(youtubeUrl: string, fallbackThumbnail: string): string {
    if (fallbackThumbnail) return fallbackThumbnail;
    
    // Extract YouTube ID from embed URL (e.g., "jtesxDCCJJI")
    const match = youtubeUrl.match(/\/embed\/([^?&]+)/);
    const videoId = match ? match[1] : '';
    
    // Return YouTube's auto-generated medium quality thumbnail
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : 'assets/images/placeholder.jpg';
  }

  // --- Slider Logic ---

  scrollSlider(sliderId: string, direction: 'left' | 'right'): void {
    const container = document.getElementById(sliderId);
    if (!container) return;
    
    const scrollAmount = 320; // Approximate card width + gap
    const currentScroll = container.scrollLeft;
    
    container.scrollTo({
      left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
      behavior: 'smooth'
    });
  }

  // --- Modal Logic ---

  // Remove the ngOnInit block entirely, you don't need it anymore.

// Update your openVideoModal method to sanitize on the fly:
openVideoModal(video: Video, category: WorkCategory): void {
  this.activeVideo = video;
  this.activeCategory = category;
  
  // Sanitize the URL at the moment it's needed
  this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(video.youtubeUrl);
  
  // Prevent body scroll when modal is open
  document.body.style.overflow = 'hidden';
}

  closeVideoModal(): void {
    // Setting to null destroys the iframe, instantly stopping the video and freeing memory
    this.activeVideo = null;
    this.activeCategory = null;
    this.safeVideoUrl = null;
    document.body.style.overflow = '';
  }

  navigateToCategory(categoryId: string): void {
    this.router.navigate(['/work', categoryId]); // Adjust route as needed
  }
}