import { AfterViewInit, Component, ElementRef, QueryList, Renderer2, ViewChildren, OnDestroy } from '@angular/core';

interface CounterState {
  element: HTMLElement;
  target: number;
  suffix: string;
  startTime: number;
  duration: number;
  isFinished: boolean;
}

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss',
})
export class Statistics implements AfterViewInit, OnDestroy {
  // Use ViewChildren to safely reference elements without direct document queries
  @ViewChildren('counter') counters!: QueryList<ElementRef<HTMLElement>>;

  private animationFrameId: number | null = null;
  private observer: IntersectionObserver | null = null;
  private counterStates: CounterState[] = [];
  private hasAnimated = false;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    // Initialize Intersection Observer to trigger animation only when visible
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.initializeCounters();
            this.startAnimationLoop();
            this.observer?.disconnect(); // Stop observing once triggered
          }
        });
      },
      { threshold: 0.2 } // Trigger when 20% of the section is visible
    );

    // Observe the first counter's parent section (or a dedicated wrapper)
    const firstCounter = this.counters.first?.nativeElement;
    if (firstCounter) {
      this.observer.observe(firstCounter.closest('section') || firstCounter);
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.observer?.disconnect();
  }

  private initializeCounters(): void {
    this.counterStates = this.counters.map((ref) => {
      const el = ref.nativeElement;
      const rawTarget = el.dataset['target'] || el.textContent?.replace(/[^\d]/g, '') || '0';
      const target = parseInt(rawTarget, 10);
      const suffix = el.dataset['suffix'] || (el.textContent?.includes('M') ? 'M' : '');

      return {
        element: el,
        target: isNaN(target) || target <= 0 ? 0 : target,
        suffix,
        startTime: performance.now(),
        duration: 1500,
        isFinished: false,
      };
    });
  }

  private startAnimationLoop = () => {
    const currentTime = performance.now();
    let allFinished = true;

    for (const state of this.counterStates) {
      if (state.isFinished) continue;

      allFinished = false;
      const elapsed = currentTime - state.startTime;
      const progress = Math.min(elapsed / state.duration, 1);
      
      // Cubic ease-out
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easedProgress * state.target);

      // OPTIMIZATION: Avoid toLocaleString() during the animation loop.
      // Just use standard string conversion for speed, apply locale only at the end.
      this.renderer.setProperty(state.element, 'textContent', `${current}${state.suffix}`);

      if (progress >= 1) {
        state.isFinished = true;
        // Apply final formatted value once
        this.renderer.setProperty(
          state.element, 
          'textContent', 
          `${state.target.toLocaleString()}${state.suffix}`
        );
      }
    }

    if (!allFinished) {
      this.animationFrameId = requestAnimationFrame(this.startAnimationLoop);
    }
  };
}