import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // Opens the print dialog. Choose "Save as PDF" to get a CV file.
  downloadCv(): void {
    window.print();
  }
}
