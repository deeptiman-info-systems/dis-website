import { CommonModule, DatePipe } from '@angular/common';

import { Component, OnInit } from '@angular/core';

import { AlertService } from '../../shared/services/alert-service';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ConsultationService } from '../../services/consultation';
import { SubmissionOverlayComponent } from '../../shared/components/submission-overlay/submission-overlay';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReactiveFormsModule,
    SubmissionOverlayComponent
  ],
  templateUrl: './consultation.html',
  styleUrl: './consultation.scss',
})

export class Consultation implements OnInit {

  consultationForm!: FormGroup;

  currentDate: Date = new Date();

  today: Date = new Date();

  days: number[] = [];

  blankDays: number[] = [];

  selectedDate: number | null = null;

  selectedSlot: string | null = null;

  isSubmitting: boolean = false;

  allTimeSlots: string[] = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM'
  ];

  timeSlots: string[] = [];

  constructor(
    private fb: FormBuilder,
    private consultationService: ConsultationService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {

    this.generateCalendar();

    this.initializeForm();

  }

  initializeForm(): void {

    this.consultationForm = this.fb.group({

      fullName: [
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

      companyName: [
        '',
        Validators.required
      ],

      requirement: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ],

      bookingDate: [
        '',
        Validators.required
      ],

      bookingSlot: [
        '',
        Validators.required
      ]

    });

  }

  generateCalendar(): void {

    this.days = [];

    this.blankDays = [];

    const year = this.currentDate.getFullYear();

    const month = this.currentDate.getMonth();

    const firstDay =
      new Date(year, month, 1).getDay();

    const lastDate =
      new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {

      this.blankDays.push(i);

    }

    for (let day = 1; day <= lastDate; day++) {

      this.days.push(day);

    }

  }

  changeMonth(step: number): void {

    this.currentDate = new Date(

      this.currentDate.getFullYear(),

      this.currentDate.getMonth() + step,

      1

    );

    this.selectedDate = null;

    this.selectedSlot = null;

    this.timeSlots = [];

    this.consultationForm.patchValue({

      bookingDate: '',

      bookingSlot: ''

    });

    this.generateCalendar();

  }

  // =========================================
  // CHECK PAST DATE
  // =========================================

  isPastDate(day: number): boolean {

    const date = new Date(

      this.currentDate.getFullYear(),

      this.currentDate.getMonth(),

      day

    );

    date.setHours(0, 0, 0, 0);

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return date < today;

  }

  // =========================================
  // SELECT DATE
  // =========================================

  selectDate(day: number): void {

    if (this.isPastDate(day)) {

      return;

    }

    this.selectedDate = day;

    this.selectedSlot = null;

    const selectedFullDate = new Date(

      this.currentDate.getFullYear(),

      this.currentDate.getMonth(),

      day

    );

    const year = this.currentDate.getFullYear();
    const month = String(this.currentDate.getMonth() + 1).padStart(2, '0');
    const date = String(day).padStart(2, '0');
    const fullDate = `${year}-${month}-${date}`;

    this.consultationForm.patchValue({

      bookingDate: fullDate,

      bookingSlot: ''

    });

    // =========================================
    // FILTER TODAY TIME SLOTS
    // =========================================

    const now = new Date();

    const isToday =

      selectedFullDate.toDateString() ===

      now.toDateString();

    if (isToday) {

      this.timeSlots = this.allTimeSlots.filter(slot => {

        const slotDate = this.convertSlotToDate(slot);

        return slotDate > now;

      });

    } else {

      this.timeSlots = [...this.allTimeSlots];

    }

  }

  // =========================================
  // CONVERT SLOT TO DATE
  // =========================================

  convertSlotToDate(slot: string): Date {

    const [time, modifier] = slot.split(' ');

    let [hours, minutes] =

      time.split(':').map(Number);

    if (modifier === 'PM' && hours !== 12) {

      hours += 12;

    }

    if (modifier === 'AM' && hours === 12) {

      hours = 0;

    }

    const date = new Date();

    date.setHours(hours);

    date.setMinutes(minutes);

    date.setSeconds(0);

    return date;

  }

  // =========================================
  // SELECT SLOT
  // =========================================

  selectSlot(slot: string): void {

    this.selectedSlot = slot;

    this.consultationForm.patchValue({

      bookingSlot: slot

    });

  }

  // =========================================
  // BOOK APPOINTMENT
  // =========================================

  bookAppointment(): void {

    // =====================================
    // PREVENT MULTIPLE CLICKS
    // =====================================

    if (this.isSubmitting) {

      return;

    }

    // =====================================
    // VALIDATE DATE & SLOT
    // =====================================

    if (!this.selectedDate || !this.selectedSlot) {

      this.alertService.showAlert(

        'error',

        'Selection Required',

        'Please select date and time slot'

      );

      return;

    }

    // =====================================
    // FORM VALIDATION
    // =====================================

    if (this.consultationForm.invalid) {

      this.consultationForm.markAllAsTouched();

      this.alertService.showAlert(

        'error',

        'Invalid Form',

        'Please fill all required fields correctly'

      );

      return;

    }

    // =====================================
    // START LOADING
    // =====================================

    this.isSubmitting = true;

    // =====================================
    // API CALL
    // =====================================

    this.consultationService

      .bookConsultation(

        this.consultationForm.value

      )

      .subscribe({

        // =================================
        // SUCCESS
        // =================================

        next: (response) => {

          this.isSubmitting = false;

          if (response?.success) {

            this.alertService.showAlert(

              'success',

              'Consultation Requested',

              response?.message ||

              'Thank you for contacting us. Our team will reach out shortly.'

            );

            // =============================
            // RESET FORM
            // =============================

            this.consultationForm.reset();

            this.selectedDate = null;

            this.selectedSlot = null;

            this.timeSlots = [];

          } else {

            this.alertService.showAlert(

              'error',

              'Booking Failed',

              response?.message ||

              'Failed to book consultation'

            );

          }

        },

        // =================================
        // ERROR
        // =================================

        error: (error) => {

          console.error(

            'Consultation API Error:',

            error

          );

          this.isSubmitting = false;

          let errorMessage =

            'Something went wrong. Please try again later.';

          // ===============================
          // NETWORK ERROR (CORS or timeout)
          // ===============================

          if (error?.status === 0) {

            errorMessage =

              'Unable to connect to server. Please check your internet connection or contact support if the issue persists.';

          }

          // ===============================
          // API ERROR MESSAGE
          // ===============================

          else if (error?.error?.message) {

            errorMessage = error.error.message;

          }

          // ===============================
          // INTERNAL SERVER ERROR
          // ===============================

          else if (error?.status === 500) {

            errorMessage =

              'Internal server error occurred. Please try again later.';

          }

          // ===============================
          // NOT FOUND
          // ===============================

          else if (error?.status === 404) {

            errorMessage =

              'Service not found. Please contact support.';

          }

          // ===============================
          // UNAUTHORIZED
          // ===============================

          else if (error?.status === 401) {

            errorMessage =

              'Unauthorized access. Please try again.';

          }

          this.alertService.showAlert(

            'error',

            'API Error',

            errorMessage

          );

        }

      });

  }

  // =========================================
  // FORM CONTROLS
  // =========================================

  get f() {

    return this.consultationForm.controls;

  }

}
