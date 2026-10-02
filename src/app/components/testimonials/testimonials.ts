import { Component, OnInit, OnDestroy, AfterViewInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface VoiceNote {
  id: string;
  clientName: string;
  subtitle: string;
  audioUrl: string;
  duration: number; // in seconds
}

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials implements OnInit, AfterViewInit, OnDestroy {
  images: string[] = [
    '/testimonials/1.png',
    '/testimonials/2.png',
    '/testimonials/3.png',
    '/testimonials/4.png',
    '/testimonials/5.png',
    '/testimonials/6.png',
    '/testimonials/7.png',
    '/testimonials/8.png',
    '/testimonials/9.png',
    '/testimonials/10.png',
    '/testimonials/11.png',
  ];

  // Voice notes data
  voiceNotes: VoiceNote[] = [
    {
      id: 'voice-1',
      clientName: 'عميل رقم 1',
      subtitle: 'شركات متوسطة',
      audioUrl: '/voice-testimonials/voice1.MP3',
      duration: 35
    },
    {
      id: 'voice-2',
      clientName: 'عميل رقم 2',
      subtitle: 'شركات متوسطة',
      audioUrl: '/voice-testimonials/voice2.MP3',
      duration: 42
    },
    {
      id: 'voice-3',
      clientName: 'عميل رقم 3',
      subtitle: 'شركات متوسطة',
      audioUrl: '/voice-testimonials/voice3.MP3',
      duration: 38
    },
    {
      id: 'voice-4',
      clientName: 'عميل رقم 4',
      subtitle: 'شركات متوسطة',
      audioUrl: '/voice-testimonials/voice4.MP3',
      duration: 54
    }
  ];

  // Waveform bars (random heights for visual effect)
  waveformBars: number[] = [30, 50, 40, 70, 60, 45, 80, 55, 65, 50, 70, 45, 60, 75, 50, 65, 55, 70, 50, 60, 45, 70, 55, 65, 50, 60];

  // Audio player state
  currentPlayingId: string | null = null;
  private audioStates = new Map<string, { currentTime: number; duration: number }>();

  private platformId = inject(PLATFORM_ID);
  private isBrowser: boolean;
  private animationFrame = 0;
  private scrollSpeed = 0.8; // pixels per frame (adjust for faster/slower scrolling)

  constructor() {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    // Wait for DOM and images to be ready
    setTimeout(() => {
      this.initInfiniteScroll();
    }, 300);
  }

  ngOnDestroy(): void {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = 0;
    }
  }

  private initInfiniteScroll(): void {
    const container = document.getElementById('testimonials-scroll-container');
    if (!container) {
      console.warn('Testimonials scroll container not found');
      return;
    }

    // Wait for images to load and layout to complete
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const scrollWidth = container.scrollWidth;
        const clientWidth = container.clientWidth;
        const setWidth = scrollWidth / 2;

        console.log('Testimonials initialized:', {
          scrollWidth,
          setWidth,
          clientWidth,
          numberOfImages: this.images.length
        });

        if (setWidth === 0 || setWidth <= clientWidth) {
          console.warn('Testimonials setWidth is invalid, retrying...', { setWidth, clientWidth });
          setTimeout(() => this.initInfiniteScroll(), 500);
          return;
        }

        this.startAutoScroll(container, setWidth);
      });
    });
  }

  private startAutoScroll(container: HTMLElement, setWidth: number): void {
    const scroll = () => {
      // Scroll forward
      container.scrollLeft += this.scrollSpeed;

      // If we've scrolled past the first set (showing the cloned images)
      // Jump back to the start to show the original images
      // Use a small buffer to ensure smooth transition
      if (container.scrollLeft >= setWidth - 10) {
        container.scrollLeft = 0;
      }

      this.animationFrame = requestAnimationFrame(scroll);
    };

    this.animationFrame = requestAnimationFrame(scroll);
  }

  // ========================= 
  // VOICE NOTE METHODS
  // =========================

  toggleVoiceNote(voiceNoteId: string): void {
    if (!this.isBrowser) return;

    const audio = document.getElementById(`audio-${voiceNoteId}`) as HTMLAudioElement;
    if (!audio) {
      console.error('Audio element not found:', `audio-${voiceNoteId}`);
      return;
    }

    if (this.currentPlayingId === voiceNoteId) {
      // Pause current
      audio.pause();
      this.currentPlayingId = null;
    } else {
      // Stop any other playing audio
      if (this.currentPlayingId) {
        const prevAudio = document.getElementById(`audio-${this.currentPlayingId}`) as HTMLAudioElement;
        if (prevAudio) {
          prevAudio.pause();
          prevAudio.currentTime = 0;
        }
      }

      // Play new audio
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Audio started playing successfully
            this.currentPlayingId = voiceNoteId;
          })
          .catch((error) => {
            console.error('Error playing audio:', error);
            console.log('Audio URL:', audio.src);
            // Reset state on error
            this.currentPlayingId = null;
          });
      }
    }
  }

  onTimeUpdate(voiceNoteId: string): void {
    if (!this.isBrowser) return;

    const audio = document.getElementById(`audio-${voiceNoteId}`) as HTMLAudioElement;
    if (!audio) return;

    this.audioStates.set(voiceNoteId, {
      currentTime: audio.currentTime,
      duration: audio.duration
    });
  }

  onAudioEnded(voiceNoteId: string): void {
    if (this.currentPlayingId === voiceNoteId) {
      this.currentPlayingId = null;
    }

    const audio = document.getElementById(`audio-${voiceNoteId}`) as HTMLAudioElement;
    if (audio) {
      audio.currentTime = 0;
    }
  }

  onAudioLoaded(voiceNoteId: string): void {
    const audio = document.getElementById(`audio-${voiceNoteId}`) as HTMLAudioElement;
    if (audio) {
      console.log(`Audio loaded: ${voiceNoteId}, duration: ${audio.duration}s`);
    }
  }

  onAudioError(voiceNoteId: string): void {
    const audio = document.getElementById(`audio-${voiceNoteId}`) as HTMLAudioElement;
    if (audio && audio.error) {
      console.error(`Audio error for ${voiceNoteId}:`, {
        code: audio.error.code,
        message: audio.error.message,
        src: audio.src
      });
    }
  }

  getProgress(voiceNoteId: string): number {
    const state = this.audioStates.get(voiceNoteId);
    if (!state || !state.duration) return 0;
    return (state.currentTime / state.duration) * 100;
  }

  getCurrentTime(voiceNoteId: string): number {
    const state = this.audioStates.get(voiceNoteId);
    return state?.currentTime || 0;
  }

  formatTime(currentTime: number, totalDuration: number): string {
    const time = this.currentPlayingId ? currentTime : totalDuration;
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}