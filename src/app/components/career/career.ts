import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '../../shared/services/alert-service';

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

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './career.html',
  styleUrls: ['./career.scss']
})
export class Career {

  careerForm!: FormGroup;

  selectedFile!: File;

  selectedFileName = '';

  fileError = '';

  isSubmitting = false;

  constants = AppConstants;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
private alertService: AlertService ) {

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
        Validators.required
      ],

      experience: [
        '',
        Validators.required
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

  onFileSelected(event: any): void {

    this.fileError = '';

    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const allowedTypes = [

      'application/pdf',

      'application/msword',

      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

    ];

    // FILE TYPE VALIDATION

    if (!allowedTypes.includes(file.type)) {

      this.fileError =
        'Only PDF, DOC and DOCX files are allowed';

      return;

    }

    // FILE SIZE VALIDATION

    if (file.size > 5 * 1024 * 1024) {

      this.fileError =
        'File size must be less than 5MB';

      return;

    }

    this.selectedFile = file;

    this.selectedFileName = file.name;

  }

  // =====================================================
  // SUBMIT FORM
  // =====================================================

  submitCareerForm(): void {

    this.fileError = '';

    if (!this.selectedFile) {

      this.fileError =
        'Please upload your resume';

      return;

    }

    if (this.careerForm.invalid) {

      this.careerForm.markAllAsTouched();

      return;

    }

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

    this.isSubmitting = true;

    this.http.post(

      this.constants.CAREER_URI,

      formData

    ).subscribe({

      next: (response: any) => {

        this.isSubmitting = false;

        //alert(response.message);
        this.alertService.showAlert(

          'success',

          'Details Sent Successfully',

          response?.message ||

          'Thank you for applying your jobs with us. Our team will reach out shortly.'
        );

        this.careerForm.reset();

        this.selectedFileName = '';

      },

      error: (error) => {

        this.isSubmitting = false;

        alert('Something went wrong');

        console.error(error);
        console.error(
          'Contact form error:',
          error
        );

        // ===============================================
        // DEFAULT ERROR MESSAGE
        // ===============================================

        let errorMessage =
          'Something went wrong. Please try again later.';

        // ===============================================
        // BACKEND ERROR MESSAGE
        // ===============================================

        if (error?.error?.message) {

          errorMessage =
            error.error.message;
        }

        // ===============================================
        // ERROR ALERT
        // ===============================================

        this.alertService.showAlert(

          'error',

          'Submission Failed',

          errorMessage
        );

      }

    });

  }

}