import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { AlertService } from '../../shared/services/alert-service';
import { SubmissionOverlayComponent } from '../../shared/components/submission-overlay/submission-overlay';

import {

  FormBuilder,

  FormGroup,

  Validators,

  ReactiveFormsModule

} from '@angular/forms';

import {

  HttpClient,

} from '@angular/common/http';

import { AppConstants } from '../common/constants/app-constants.const';
import { MatCardModule } from '@angular/material/card';

@Component({

  selector: 'app-careers',

  standalone: true,

  imports: [

    CommonModule,

    ReactiveFormsModule,
    MatCardModule,
    SubmissionOverlayComponent,

  ],

  templateUrl: './career.html',

  styleUrls: ['./career.scss']

})

export class Career {

  // =====================================================
  // POSITIONS
  // =====================================================

  positions: string[] = [

    'Frontend Developer',

    'Backend Developer',

    'Full Stack Developer',

    'UI/UX Designer',

    'QA Engineer',

    'DevOps Engineer',

    'Other'

  ];

  // =====================================================
  // VARIABLES
  // =====================================================

  careerForm!: FormGroup;

  selectedFile: File | null = null;

  selectedFileName: string = '';

  fileError: string = '';

  isSubmitting: boolean = false;

  constants = AppConstants;

  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(

    private fb: FormBuilder,

    private http: HttpClient,

    private alertService: AlertService

  ) {

    this.careerForm = this.fb.group({

      full_name: [

        '',

        [

          Validators.required,

          Validators.minLength(3)

        ]

      ],

      email: [

        '',

        [

          Validators.required,

          Validators.email

        ]

      ],

      position: [

        '',

        [

          Validators.required

        ]

      ],

      experience: [

        '',

        [

          Validators.required

        ]

      ],

      cover_letter: [

        '',

        [

          Validators.required,

          Validators.minLength(20)

        ]

      ]

    });

  }

  // =====================================================
  // FILE SELECT
  // =====================================================

  onFileSelected(event: Event): void {

    this.fileError = '';

    const input = event.target as HTMLInputElement;

    // =====================================================
    // EMPTY FILE VALIDATION
    // =====================================================

    if (!input.files || input.files.length === 0) {

      this.fileError = 'Please upload your resume';

      this.selectedFile = null;

      this.selectedFileName = '';

      return;

    }

    const file = input.files[0];

    const allowedTypes = [

      'application/pdf',

      'application/msword',

      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

    ];

    const maxSize = 5 * 1024 * 1024;

    // =====================================================
    // FILE TYPE VALIDATION
    // =====================================================

    if (!allowedTypes.includes(file.type)) {

      this.fileError =

        'Only PDF, DOC and DOCX files are allowed';

      this.selectedFile = null;

      this.selectedFileName = '';

      input.value = '';

      return;

    }

    // =====================================================
    // FILE SIZE VALIDATION
    // =====================================================

    if (file.size > maxSize) {

      this.fileError =

        'File size must be less than 5MB';

      this.selectedFile = null;

      this.selectedFileName = '';

      input.value = '';

      return;

    }

    // =====================================================
    // SUCCESS
    // =====================================================

    this.selectedFile = file;

    this.selectedFileName = file.name;

    this.fileError = '';

  }

  // =====================================================
  // SUBMIT FORM
  // =====================================================

  submitCareerForm(): void {

    this.fileError = '';

    // =====================================================
    // FORM VALIDATION
    // =====================================================

    if (this.careerForm.invalid) {

      this.careerForm.markAllAsTouched();

      return;

    }

    // =====================================================
    // FILE VALIDATION
    // =====================================================

    if (!this.selectedFile) {

      this.fileError =

        'Please upload your resume';

      return;

    }

    // =====================================================
    // FORM DATA
    // =====================================================

    const formData = new FormData();

    formData.append(

      'full_name',

      this.careerForm.value.full_name

    );

    formData.append(

      'email',

      this.careerForm.value.email

    );

    formData.append(

      'position',

      this.careerForm.value.position

    );

    formData.append(

      'experience',

      this.careerForm.value.experience

    );

    formData.append(

      'cover_letter',

      this.careerForm.value.cover_letter

    );

    formData.append(

      'resume',

      this.selectedFile

    );

    // =====================================================
    // API CALL
    // =====================================================

    this.isSubmitting = true;

    this.http.post(

      this.constants.CAREER_URI,

      formData

    ).subscribe({

      next: (response: any) => {

        this.isSubmitting = false;

        // =====================================================
        // SUCCESS ALERT
        // =====================================================

        this.alertService.showAlert(

          'success',

          'Details Sent Successfully',

          response?.message ||

          'Thank you for applying for jobs with us. Our team will reach out shortly.'

        );

        // =====================================================
        // RESET FORM
        // =====================================================

        this.careerForm.reset({

          position: ''

        });

        this.selectedFile = null;

        this.selectedFileName = '';

        this.fileError = '';

      },

      error: (error) => {

        this.isSubmitting = false;

        console.error(error);

        console.error(

          'Career form error:',

          error

        );

        // =====================================================
        // DEFAULT ERROR MESSAGE
        // =====================================================

        let errorMessage =

          'Something went wrong. Please try again later.';

        // =====================================================
        // BACKEND ERROR MESSAGE
        // =====================================================

        if (error?.error?.message) {

          errorMessage =

            error.error.message;

        }

        // =====================================================
        // ERROR ALERT
        // =====================================================

        this.alertService.showAlert(

          'error',

          'Submission Failed',

          errorMessage

        );

      }

    });

  }

}
