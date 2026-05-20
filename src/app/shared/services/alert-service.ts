import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

// =========================================================
// ALERT MODEL
// =========================================================

export interface AlertModel {

  show: boolean;

  type: 'success' | 'error' | 'warning' | 'info';

  title: string;

  message: string;
}

@Injectable({

  providedIn: 'root'
})

export class AlertService {

  // =======================================================
  // ALERT SUBJECT
  // =======================================================

  private alertSubject =

    new BehaviorSubject<AlertModel>({

      show: false,

      type: 'success',

      title: '',

      message: ''
    });

  // =======================================================
  // ALERT OBSERVABLE
  // =======================================================

  alert$ = this.alertSubject.asObservable();

  // =======================================================
  // TIMER
  // =======================================================

  private timeout: any;

  // =======================================================
  // SHOW ALERT
  // =======================================================

  showAlert(

    type: 'success' | 'error' | 'warning' | 'info',

    title: string,

    message: string

  ): void {

    // CLEAR OLD TIMER

    if (this.timeout) {

      clearTimeout(this.timeout);
    }

    // SHOW ALERT

    this.alertSubject.next({

      show: true,

      type,

      title,

      message
    });

    // AUTO CLOSE

    this.timeout = setTimeout(() => {

      this.closeAlert();

    }, 4000);
  }

  // =======================================================
  // CLOSE ALERT
  // =======================================================

  closeAlert(): void {

    this.alertSubject.next({

      show: false,

      type: 'success',

      title: '',

      message: ''
    });

    if (this.timeout) {

      clearTimeout(this.timeout);
    }
  }
}