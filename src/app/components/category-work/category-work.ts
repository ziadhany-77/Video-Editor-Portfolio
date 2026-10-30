import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { getCategoryById } from '../latest-work/latest-work.data';
import { WorkCategory, Video } from '../latest-work/latest-work.models';

@Component({
  selector: 'app-category-work',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-work.html',
  styleUrl: './category-work.scss'
})
export class CategoryWork implements OnInit {
  category: WorkCategory | undefined;
  categoryNotFound = false;

  // Single Modal State
  activeVideo: Video | null = null;
  safeVideoUrl: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const categoryId = params['category'];
      this.category = getCategoryById(categoryId);
      
      if (!this.category) {
        this.categoryNotFound = true;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/'], { fragment: 'work' });
  }

  // --- Modal Logic ---

  openVideoModal(video: Video): void {
    this.activeVideo = video;
    // Sanitize on the fly to ensure correct URL and avoid mutation bugs
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(video.youtubeUrl);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeVideoModal(): void {
    // Setting to null destroys the iframe, instantly stopping the video and freeing memory
    this.activeVideo = null;
    this.safeVideoUrl = null;
    document.body.style.overflow = '';
  }

  // --- Helper Methods ---

  getYoutubeThumbnail(youtubeUrl: string, fallbackThumbnail: string): string {
    if (fallbackThumbnail) return fallbackThumbnail;
    
    const videoIdMatch = youtubeUrl.match(/(?:embed\/|v=|vi\/|youtu\.be\/)([^?&\/\s]{11})/);
    const videoId = videoIdMatch ? videoIdMatch[1] : '';
    
    return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : 'assets/images/placeholder.jpg';
  }

  handleImageError(event: Event, youtubeUrl: string): void {
    const img = event.target as HTMLImageElement;
    img.onerror = null; // Prevent infinite error loops
    
    const videoIdMatch = youtubeUrl.match(/(?:embed\/|v=|vi\/|youtu\.be\/)([^?&\/\s]{11})/);
    const videoId = videoIdMatch ? videoIdMatch[1] : '';
    
    if (videoId) {
      img.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    } else {
      img.src = 'assets/images/placeholder.jpg';
    }
  }

  getAspectRatioClass(category: WorkCategory): string {
    return category.id === 'reels' ? 'aspect-9-16' : 'aspect-16-9';
  }

  getCardWidthClass(category: WorkCategory): string {
    return category.id === 'reels' ? 'scroll-card-narrow' : 'scroll-card-wide';
  }
}