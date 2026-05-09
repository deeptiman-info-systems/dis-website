import { Component } from '@angular/core';
import { AppConstants } from '../constants/app-constants.const';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  constants = AppConstants;
}
