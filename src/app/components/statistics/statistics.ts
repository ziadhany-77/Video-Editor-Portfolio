import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-statistics',
  imports: [],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss',
})
export class Statistics implements AfterViewInit{
  ngAfterViewInit(): void {
    const counters = document.querySelectorAll<HTMLElement>('.counter');

    counters.forEach(counter => {
      const rawTarget = counter.dataset['target'] || counter.textContent?.replace(/[^\d]/g, '') || '0';
      const target = parseInt(rawTarget, 10);
      const suffix = counter.dataset['suffix'] || (counter.textContent?.includes('M') ? 'M' : '');

      if (isNaN(target) || target <= 0) return;

      const duration = 1500;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Smooth cubic ease-out animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easedProgress * target);

        counter.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString() + suffix;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }
}
