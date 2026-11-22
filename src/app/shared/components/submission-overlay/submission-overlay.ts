import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-submission-overlay',
  standalone: true,
  templateUrl: './submission-overlay.html',
  styleUrl: './submission-overlay.css'
})
export class SubmissionOverlayComponent {
  @Input() message = 'Sending your information securely.';
}
