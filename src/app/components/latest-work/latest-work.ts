import {
  Component,
  OnDestroy,
  AfterViewInit,
  HostListener,
} from '@angular/core';

@Component({
  selector: 'app-latest-work',
  imports: [],
  templateUrl: './latest-work.html',
  styleUrl: './latest-work.scss',
})
export class LatestWork implements AfterViewInit, OnDestroy {

  // Width of one original set of cards per slider (half of total scrollWidth after cloning)
  private setWidths: { [key: string]: number } = {};

  // Slider IDs this component manages
  private readonly sliderIds = ['slider1', 'slider2'];

  private resizeTimeout: any = null;
  private scrollListeners: { [key: string]: (e: Event) => void } = {};

  ngAfterViewInit(): void {
    // Wait for DOM paint and media rendering
    setTimeout(() => {
      this.sliderIds.forEach(id => this.initSlider(id));
    }, 150);
  }

  @HostListener('window:resize')
  onResize(): void {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      this.sliderIds.forEach(id => {
        const slider = document.getElementById(id);
        if (slider) {
          this.setWidths[id] = slider.scrollWidth / 2;
        }
      });
    }, 200);
  }

  ngOnDestroy(): void {
    // Clean up scroll listeners
    this.sliderIds.forEach(id => {
      const slider = document.getElementById(id);
      if (slider && this.scrollListeners[id]) {
        slider.removeEventListener('scroll', this.scrollListeners[id]);
      }
    });
    clearTimeout(this.resizeTimeout);
  }

  // ---------------------------------------------------------------------------
  // PRIVATE — setup
  // ---------------------------------------------------------------------------

  /**
   * Clones all cards to enable seamless wraparound,
   * measures set-width and attaches seamless loop listeners.
   */
  private initSlider(sliderId: string): void {
    const slider = document.getElementById(sliderId);
    if (!slider || slider.hasAttribute('data-initialized')) return;

    slider.setAttribute('data-initialized', 'true');

    // Clone all original children once
    const originals = Array.from(slider.children);
    originals.forEach(child => slider.appendChild(child.cloneNode(true)));

    // Half of total scrollWidth = width of one original set
    this.setWidths[sliderId] = slider.scrollWidth / 2;

    // Attach passive scroll listener for seamless loop on manual swipe / touch scroll
    const onScroll = () => {
      const setWidth = this.setWidths[sliderId];
      if (!setWidth) return;

      if (slider.scrollLeft >= setWidth * 1.95) {
        slider.scrollLeft -= setWidth;
      } else if (slider.scrollLeft <= 2) {
        // Only wrap forward if user is swiping backward at the very start
        // slider.scrollLeft += setWidth;
      }
    };

    this.scrollListeners[sliderId] = onScroll;
    slider.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // PUBLIC — template bindings
  // ---------------------------------------------------------------------------

  /**
   * Left / right nav buttons: scroll one card at a time with smooth animation.
   * Handles wraparound using the clone trick so the loop is seamless.
   */
  scrollSlider(sliderId: string, direction: 'left' | 'right'): void {
    const slider = document.getElementById(sliderId);
    if (!slider) return;

    const firstCard = slider.querySelector('.scroll-card') as HTMLElement | null;
    const cardWidth = firstCard?.offsetWidth ?? 280;
    const gap = 24; // 1.5rem — matches SCSS gap
    const step = cardWidth + gap;

    let target = direction === 'left'
      ? slider.scrollLeft - step
      : slider.scrollLeft + step;

    const setWidth = this.setWidths[sliderId] ?? (slider.scrollWidth / 2);

    // Right edge: silently jump back before smooth-scrolling forward
    if (target >= setWidth) {
      slider.scrollLeft = target - setWidth;
      target = slider.scrollLeft + step;
    }

    // Left edge: wrap to the clone zone equivalent
    if (target < 0) {
      slider.scrollLeft = setWidth + target;
      target = slider.scrollLeft;
    }

    try {
      slider.scrollTo({ left: target, behavior: 'smooth' });
    } catch {
      slider.scrollLeft = target;
    }
  }

  /**
   * Stops YouTube video inside a modal when closed to prevent background audio.
   */
  stopModalVideo(modalId: string): void {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    const iframe = modal.querySelector('iframe') as HTMLIFrameElement | null;
    if (iframe) {
      const saved = iframe.src;
      iframe.src = '';
      setTimeout(() => { iframe.src = saved; }, 50);
    }
  }
}
