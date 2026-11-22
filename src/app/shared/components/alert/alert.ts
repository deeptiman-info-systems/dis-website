import {

  Component,

  OnInit

} from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';

import { MatIconModule } from '@angular/material/icon';

import {

  AlertModel,

  AlertService

} from '../../services/alert-service';

@Component({

  selector: 'app-alert',

  standalone: true,

  imports: [

    CommonModule,

    MatButtonModule,

    MatIconModule
  ],

  templateUrl: './alert.html',

  styleUrl: './alert.css'
})

export class AppAlertComponent implements OnInit {

  // =======================================================
  // ALERT DATA
  // =======================================================

  alert!: AlertModel;

  // =======================================================
  // CONSTRUCTOR
  // =======================================================

  constructor(

    public alertService: AlertService
  ) {}

  // =======================================================
  // INIT
  // =======================================================

  ngOnInit(): void {

    this.alertService.alert$

    .subscribe({

      next: (response) => {

        this.alert = response;
      }
    });
  }

  // =======================================================
  // CLOSE ALERT
  // =======================================================

  closeAlert(): void {

    this.alertService.closeAlert();
  }
}
