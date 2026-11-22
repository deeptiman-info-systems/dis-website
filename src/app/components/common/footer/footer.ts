import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppConstants } from '../constants/app-constants.const';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  constants = AppConstants;
}
