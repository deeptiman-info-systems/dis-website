import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
standalone: true,
imports: [MatCardModule,RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {

}
