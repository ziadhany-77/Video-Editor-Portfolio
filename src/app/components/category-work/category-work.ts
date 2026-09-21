import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { getCategoryById } from '../latest-work/latest-work.data';
import { WorkCategory, Video } from '../latest-work/latest-work.models';

@Component({
  selector: 'app-category-work',
  imports: [CommonModule],
  templateUrl: './category-work.html',
  styleUrl: './category-work.scss'
})
export class CategoryWork implements OnInit {
  category: WorkCategory | undefined;
  categoryNotFound = false;

  // Platform check for SSR compatibility
  private platformId = inject(PLATFORM_ID);
  private isBrowser: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    // Get category ID from route
    this.route.params.subscribe(params => {
      const categoryId = params['category'];
      this.category = getCategoryById(categoryId);
      
      if (!this.category) {
        this.categoryNotFound = true;
      }
    });
  }

  /**
   * Navigate back to the work section
   */
  goBack(): void {
    this.router.navigate(['/'], { fragment: 'work' });
  }

  /**
   * Get the aspect ratio class for video cards
   */
  getAspectRatioClass(category: WorkCategory): string {
    return category.id === 'real-estate' 
      ? 'aspect-16-9' 
      : 'aspect-9-16';
  }

  /**
   * Get the card width class for video cards
   */
  getCardWidthClass(category: WorkCategory): string {
    return category.id === 'real-estate'
      ? 'video-card-wide'
      : '';
  }

  /**
   * Stops the YouTube video inside a modal when it closes.
   */
  stopModalVideo(videoId: string): void {
    if (!this.isBrowser) return;

    const modalId = `modal-${videoId}`;
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const iframe = modal.querySelector('iframe');
    if (iframe) {
      const currentSrc = iframe.getAttribute('src') || '';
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
