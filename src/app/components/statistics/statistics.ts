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
      const target = Number(counter.dataset['target']);
      const suffix = counter.dataset['suffix'] || '';

      const duration = 1500;
      const startTime = performance.now();

      const updateCounter = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const current = Math.floor(easedProgress * target);

        counter.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }
}
