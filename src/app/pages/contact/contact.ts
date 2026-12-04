import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  // TODO: replace with your real details
  readonly email = 'your.email@example.com';
  readonly github = 'https://github.com/<yourusername>';
  readonly linkedin = 'https://www.linkedin.com/in/<yourprofile>';

  // Opens the visitor's email app with the message filled in (no backend needed)
  send(name: string, message: string): void {
    const subject = encodeURIComponent(`Hello from ${name || 'a visitor'}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
  }
}
