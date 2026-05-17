import { Component } from '@angular/core';

import {
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import { HttpClient } from '@angular/common/http';

import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';

import { MatFormFieldModule } from '@angular/material/form-field';

import { MatIconModule } from '@angular/material/icon';

import { MatInputModule } from '@angular/material/input';

import { MatCardModule } from "@angular/material/card";

import { AppConstants } from '../common/constants/app-constants.const';


@Component({

  selector: 'app-contact',

  standalone: true,

  imports: [

    CommonModule,

    ReactiveFormsModule,

    FormsModule,

    MatFormFieldModule,

    MatInputModule,

    MatButtonModule,

    MatIconModule,

    MatCardModule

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
  // LOADING
  // =========================================================

  isSubmitting = false;

  // =========================================================
  // ALERT
  // =========================================================

  alert = {

    show: false,

    type: 'success',

    title: '',

    message: ''

  };

  // =========================================================
  // CONTACT MODEL
  // =========================================================

  contact = {

    full_name: '',

    email: '',

    mobile: '',

    whatsapp: '',

    country: '',

    company_name: '',

    service: '',

    message: ''

  };

  // =========================================================
  // CONSTRUCTOR
  // =========================================================

  constructor(
    private http: HttpClient
  ) {}

  // =========================================================
  // SHOW ALERT
  // =========================================================

  showAlert(
    type: 'success' | 'error',
    title: string,
    message: string
  ){

    this.alert = {

      show: true,

      type,

      title,

      message

    };

    setTimeout(() => {

      this.alert.show = false;

    }, 4000);

  }

  // =========================================================
  // CLOSE ALERT
  // =========================================================

  closeAlert(){

    this.alert.show = false;

  }

  // =========================================================
  // SUBMIT FORM
  // =========================================================

  submitForm(form: any){

    if(form.invalid){

      return;

    }

    this.isSubmitting = true;

    this.http.post(

      this.constants.CONTACT_FORM_URI,

      this.contact

    ).subscribe({

      next: (response: any) => {

        this.showAlert(
          'success',
          'Success',
          response.message
        );

        this.contact = {

          full_name: '',
          email: '',
          mobile: '',
          whatsapp: '',
          country: '',
          company_name: '',
          service: '',
          message: ''

        };

        form.resetForm();

        this.isSubmitting = false;

      },

      error: (error) => {

        console.error(error);

        this.showAlert(
          'error',
          'Submission Failed',
          'Something went wrong. Please try again.'
        );

        this.isSubmitting = false;

      }

    });

  }

}