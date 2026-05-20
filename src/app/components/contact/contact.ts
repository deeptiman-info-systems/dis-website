import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormsModule,
  ReactiveFormsModule,
  NgForm
} from '@angular/forms';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { finalize } from 'rxjs/operators';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';

import { AppConstants } from '../common/constants/app-constants.const';

@Component({

  selector: 'app-contact',

  standalone: true,

  imports: [

    CommonModule,

    FormsModule,
    ReactiveFormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSelectModule
  ],

  templateUrl: './contact.html',

  styleUrl: './contact.scss',
})

export class Contact {

  // =========================================================
  // CONSTANTS
  // =========================================================

  constants = AppConstants;

  // =========================================================
  // LOADING STATE
  // =========================================================

  isSubmitting = false;

  // =========================================================
  // ALERT TIMER
  // =========================================================

  private alertTimeout: any;

  // =========================================================
  // SERVICES LIST
  // =========================================================

  services = [

    {
      value: 'IT Staffing',
      description: 'Hire skilled IT professionals'
    },

    {
      value: 'Consulting',
      description: 'Strategic business consulting'
    },

    {
      value: 'Software Development',
      description: 'Web & mobile app development'
    },

    {
      value: 'Cloud Solutions',
      description: 'AWS, Azure & DevOps services'
    },

    {
      value: 'AI & Automation',
      description: 'AI powered business solutions'
    }
  ];

  // =========================================================
  // ALERT MODEL
  // =========================================================

  alert: {

    show: boolean;

    type: 'success' | 'error';

    title: string;

    message: string;

  } = {

    show: false,

    type: 'success',

    title: '',

    message: ''
  };

  // =========================================================
  // CONTACT FORM MODEL
  // =========================================================

  contact = this.getEmptyForm();

  // =========================================================
  // CONSTRUCTOR
  // =========================================================

  constructor(
    private http: HttpClient
  ) {}

  // =========================================================
  // EMPTY FORM
  // =========================================================

  private getEmptyForm() {

    return {

      full_name: '',

      email: '',

      mobile: '',

      whatsapp: '',

      country: '',

      company_name: '',

      // MULTI SELECT ARRAY
      services: [] as string[],

      message: ''
    };
  }

  // =========================================================
  // GET SELECTED SERVICES
  // =========================================================

  getSelectedServices(): string {

    if (
      !this.contact.services ||
      this.contact.services.length === 0
    ) {

      return 'Select Services';
    }

    return this.contact.services.join(', ');
  }

  // =========================================================
  // SHOW ALERT POPUP
  // =========================================================

  showAlert(
    type: 'success' | 'error',
    title: string,
    message: string
  ): void {

    // CLEAR EXISTING TIMER

    if (this.alertTimeout) {

      clearTimeout(this.alertTimeout);
    }

    // SHOW POPUP

    this.alert = {

      show: true,

      type,

      title,

      message
    };

    // AUTO CLOSE AFTER 4 SECONDS

    this.alertTimeout = setTimeout(() => {

      this.closeAlert();

    }, 4000);
  }

  // =========================================================
  // CLOSE ALERT
  // =========================================================

  closeAlert(): void {

    this.alert.show = false;

    if (this.alertTimeout) {

      clearTimeout(this.alertTimeout);
    }
  }

  // =========================================================
  // SUBMIT FORM
  // =========================================================

  submitForm(form: NgForm): void {

    // =====================================================
    // VALIDATION
    // =====================================================

    if (
      form.invalid ||
      this.contact.services.length === 0
    ) {

      this.showAlert(

        'error',

        'Validation Error',

        'Please fill all required fields correctly.'
      );

      return;
    }

    // =====================================================
    // START LOADING
    // =====================================================

    this.isSubmitting = true;

    // =====================================================
    // PREPARE PAYLOAD
    // =====================================================

    const payload = {

      full_name: this.contact.full_name,

      email: this.contact.email,

      mobile: this.contact.mobile,

      whatsapp: this.contact.whatsapp,

      country: this.contact.country,

      company_name: this.contact.company_name,

      services: this.contact.services,

      message: this.contact.message
    };

    // =====================================================
    // DEBUG LOG
    // =====================================================

    console.log('FINAL PAYLOAD => ', payload);

    // =====================================================
    // HEADERS
    // =====================================================

    const headers = new HttpHeaders({

      'Content-Type': 'application/json'
    });

    // =====================================================
    // API CALL
    // =====================================================

    this.http.post(

      this.constants.CONTACT_FORM_URI,

      payload,

      { headers }

    )
    .pipe(

      finalize(() => {

        this.isSubmitting = false;
      })
    )
    .subscribe({

      // ===================================================
      // SUCCESS
      // ===================================================

      next: (response: any) => {

        console.log('API SUCCESS => ', response);

        this.showAlert(

          'success',

          'Message Sent Successfully',

          response?.message ||
          'Thank you for contacting us. Our team will reach out shortly.'
        );

        // RESET MODEL

        this.contact = this.getEmptyForm();

        // RESET FORM

        form.resetForm();
      },

      // ===================================================
      // ERROR
      // ===================================================

      error: (error) => {

        console.error(
          'Contact form error:',
          error
        );

        let errorMessage =
          'Something went wrong. Please try again later.';

        // BACKEND ERROR MESSAGE

        if (error?.error?.message) {

          errorMessage = error.error.message;
        }

        this.showAlert(

          'error',

          'Submission Failed',

          errorMessage
        );
      }
    });
  }
}