import { osEventBus } from './EventBus';

export interface SongMetadata {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  year: string;
  favorite: boolean;
  mood: string;
  coverImage: string;
  audioFile: string;
  tags: string[];
}

class MediaService {
  private audio: HTMLAudioElement;
  private queue: SongMetadata[] = [];
  private currentIndex: number = -1;
  private loop: boolean = false;
  private shuffle: boolean = false;
  private originalQueue: SongMetadata[] = []; // to restore order after shuffle
  
  constructor() {
    this.audio = new Audio();
    
    // Wire up HTMLAudioElement events to osEventBus
    this.audio.addEventListener('play', () => osEventBus.emit('MEDIA_PLAY'));
    this.audio.addEventListener('pause', () => osEventBus.emit('MEDIA_PAUSE'));
    this.audio.addEventListener('timeupdate', () => {
      osEventBus.emit('MEDIA_TIME_UPDATE', { 
        currentTime: this.audio.currentTime, 
        duration: this.audio.duration 
      });
    });
    this.audio.addEventListener('ended', () => {
      if (this.loop) {
        this.audio.currentTime = 0;
        this.audio.play();
      } else {
        this.next();
      }
    });
    this.audio.addEventListener('error', (e) => {
      console.error('[MediaService] Audio error', e);
      this.next(); // Skip broken tracks
    });
  }

  public getQueue() { return this.queue; }
  public getCurrentTrack() { return this.currentIndex >= 0 && this.currentIndex < this.queue.length ? this.queue[this.currentIndex] : null; }
  public isPlaying() { return !this.audio.paused && this.audio.currentTime > 0; }
  public getVolume() { return this.audio.volume; }
  public setVolume(vol: number) { this.audio.volume = vol; }
  public isShuffle() { return this.shuffle; }
  public isLoop() { return this.loop; }
  public getCurrentTime() { return this.audio.currentTime; }
  public getDuration() { return this.audio.duration; }

  public async fetchLibrary(): Promise<SongMetadata[]> {
    try {
      const res = await fetch('/content/music/songs.json');
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Could not fetch songs library', e);
    }
    return [];
  }

  public setQueue(songs: SongMetadata[]) {
    this.queue = [...songs];
    this.originalQueue = [...songs];
    if (this.shuffle) {
      this.applyShuffle();
    }
    this.currentIndex = 0;
    this.loadCurrentTrack();
    osEventBus.emit('MEDIA_QUEUE_CHANGED', this.queue);
  }

  public enqueue(song: SongMetadata) {
    this.queue.push(song);
    this.originalQueue.push(song);
    if (this.currentIndex === -1) {
      this.currentIndex = 0;
      this.loadCurrentTrack();
    }
    osEventBus.emit('MEDIA_QUEUE_CHANGED', this.queue);
  }

  public play(index?: number) {
    if (index !== undefined && index >= 0 && index < this.queue.length) {
      this.currentIndex = index;
      this.loadCurrentTrack();
    }
    this.audio.play().catch(e => console.warn('Autoplay blocked:', e));
  }

  public pause() {
    this.audio.pause();
  }

  public togglePlay() {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  public next() {
    if (this.queue.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.queue.length;
    this.loadCurrentTrack();
    this.play();
  }

  public prev() {
    if (this.queue.length === 0) return;
    if (this.audio.currentTime > 3) {
      this.audio.currentTime = 0;
    } else {
      this.currentIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
      this.loadCurrentTrack();
      this.play();
    }
  }

  public seek(time: number) {
    this.audio.currentTime = time;
  }

  public toggleShuffle() {
    this.shuffle = !this.shuffle;
    if (this.shuffle) {
      const currentTrack = this.getCurrentTrack();
      this.applyShuffle();
      if (currentTrack) {
        this.currentIndex = this.queue.findIndex(s => s.id === currentTrack.id);
      }
    } else {
      const currentTrack = this.getCurrentTrack();
      this.queue = [...this.originalQueue];
      if (currentTrack) {
        this.currentIndex = this.queue.findIndex(s => s.id === currentTrack.id);
      }
    }
    osEventBus.emit('MEDIA_SETTINGS_CHANGED');
  }

  public toggleLoop() {
    this.loop = !this.loop;
    osEventBus.emit('MEDIA_SETTINGS_CHANGED');
  }

  private applyShuffle() {
    for (let i = this.queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.queue[i], this.queue[j]] = [this.queue[j], this.queue[i]];
    }
  }

  private loadCurrentTrack() {
    const track = this.getCurrentTrack();
    if (track) {
      this.audio.src = `/content/music/${track.audioFile}`;
      this.audio.load();
      osEventBus.emit('MEDIA_TRACK_CHANGED', track);
    } else {
      this.audio.src = '';
    }
  }

  // Persistence hooks
  public saveState() {
    localStorage.setItem('retroos_media_state', JSON.stringify({
      currentIndex: this.currentIndex,
      queue: this.originalQueue,
      shuffle: this.shuffle,
      loop: this.loop,
      volume: this.audio.volume
    }));
  }

  public loadState() {
    try {
      const state = localStorage.getItem('retroos_media_state');
      if (state) {
        const parsed = JSON.parse(state);
        if (parsed.queue && parsed.queue.length > 0) {
          this.originalQueue = parsed.queue;
          this.queue = [...this.originalQueue];
          this.shuffle = !!parsed.shuffle;
          if (this.shuffle) this.applyShuffle();
          this.loop = !!parsed.loop;
          this.audio.volume = parsed.volume !== undefined ? parsed.volume : 1;
          
          if (parsed.currentIndex !== undefined && parsed.currentIndex >= 0 && parsed.currentIndex < this.queue.length) {
             this.currentIndex = parsed.currentIndex;
             this.loadCurrentTrack();
          }
        }
      }
    } catch (e) {
      console.warn('Failed to load media state', e);
    }
  }
}

export const osMedia = new MediaService();
