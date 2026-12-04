import { Component, HostListener, computed, signal } from '@angular/core';

interface Photo {
  file: string;   // file name inside public/photos/
  title: string;
  place: string;
}

@Component({
  selector: 'app-photography',
  imports: [],
  templateUrl: './photography.html',
  styleUrl: './photography.css'
})
export class Photography {
  // ADD YOUR PHOTOS HERE: one line per photo.
  // 1) Copy the image into public/photos/   2) Add a line below with the same file name.
  readonly photos: Photo[] = [
    { file: 'shirocat.jpg', title: 'My Lovely Shiro', place: 'Home' },
    { file: 'KL.jpeg', title: 'Lovely KL', place: 'Kuala Lumpur' },
    { file: 'Masjidpatanni.jpeg', title: 'Masjid Patanni', place: 'Pattanni, Thailand' },
    { file: 'CandySendai.jpeg', title: 'Old School Candy Shop', place: 'Sendai' },
    { file: 'hanagasaYamagata.jpeg', title: 'Hanagase Yamagata', place: 'yamagata' },
    { file: 'yama.jpeg', title: 'Add your title', place: 'Add the place' },
  ];

  // No leading "/" so the path still works under the GitHub Pages base-href.
  src(photo: Photo): string {
    return 'photos/' + photo.file;
  }

  readonly selected = signal<number | null>(null);
  readonly current = computed(() => {
    const i = this.selected();
    return i === null ? null : this.photos[i];
  });

  open(i: number): void { this.selected.set(i); }
  close(): void { this.selected.set(null); }

  next(): void {
    const i = this.selected();
    if (i !== null) this.selected.set((i + 1) % this.photos.length);
  }
  prev(): void {
    const i = this.selected();
    if (i !== null) this.selected.set((i - 1 + this.photos.length) % this.photos.length);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (this.selected() === null) return;
    if (e.key === 'Escape') this.close();
    if (e.key === 'ArrowRight') this.next();
    if (e.key === 'ArrowLeft') this.prev();
  }
}
