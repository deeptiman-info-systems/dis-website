import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import {
  HttpClient,
} from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { SubmissionOverlayComponent } from '../../shared/components/submission-overlay/submission-overlay';

@Component({
  selector: 'app-hire-developer',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    SubmissionOverlayComponent,
  
  ],

  templateUrl: './hire-developer.html',

  styleUrls: ['./hire-developer.scss']
})

export class HireDeveloper {

  // =========================================
  // API URL
  // =========================================

  apiUrl =
    'https://yourdomain.com/api/hire-developer.php';


  // =========================================
  // FORM
  // =========================================

  hireForm: FormGroup;


  // =========================================
  // LOADING & MESSAGE STATES
  // =========================================

  loading = false;

  successMessage = '';

  errorMessage = '';


  // =========================================
  // TECHNOLOGY OPTIONS
  // =========================================

  technologies: string[] = [

    'Java Development',

    'Spring Boot',

    'Angular Development',

    'React.js',

    'Node.js',

    'Python Development',

    'DevOps Engineering',

    'AWS / Cloud Engineers',

    'Mobile App Development',

    'UI/UX Design'

  ];


  // =========================================
  // CONSTRUCTOR
  // =========================================

  constructor(

    private fb: FormBuilder,

    private http: HttpClient

  ) {

    this.hireForm = this.fb.group({

      name: [

        '',

        Validators.required

      ],

      email: [

        '',

        [
          Validators.required,
          Validators.email
        ]

      ],

      company: [''],

      phone: [''],

      technology: [

        '',

        Validators.required

      ],

      hiringModel: [

        'Dedicated Developer'

      ],

      message: ['']

    });

  }


  // =========================================
  // SUBMIT FORM
  // =========================================

  submitForm(): void {

    // RESET MESSAGES

    this.successMessage = '';

    this.errorMessage = '';


    // VALIDATE FORM

    if (this.hireForm.invalid) {

      this.hireForm.markAllAsTouched();

      this.errorMessage =
        'Please fill all required fields';

      return;

    }


    // START LOADING

    this.loading = true;


    // API CALL

    this.http.post<any>(

      this.apiUrl,

      this.hireForm.value

    ).subscribe({

      next: (response) => {

        this.loading = false;


        // SUCCESS

        if (response.success) {

          this.successMessage =
            response.message ||
            'Request submitted successfully';


          // RESET FORM

          this.hireForm.reset({

            hiringModel:
              'Dedicated Developer'

          });

        }

        // ERROR RESPONSE

        else {

          this.errorMessage =
            response.message ||
            'Submission failed';

        }

      },


      // SERVER ERROR

      error: (error) => {

        console.error(error);

        this.loading = false;

        this.errorMessage =
          'Something went wrong. Please try again later.';

      }

    });

  }

}
