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




@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReactiveFormsModule
  ],
  templateUrl: './consultation.html',
  styleUrl: './consultation.scss',
})

export class Consultation implements OnInit {

  consultationForm!: FormGroup;

  currentDate: Date = new Date();

  days: number[] = [];

  blankDays: number[] = [];

  selectedDate: number | null = null;

  selectedSlot: string | null = null;

  isSubmitting: boolean = false;

  timeSlots: string[] = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM'
  ];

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

    this.consultationForm.patchValue({
      bookingDate: '',
      bookingSlot: ''
    });

    this.generateCalendar();

  }

  selectDate(day: number): void {

    this.selectedDate = day;

    this.selectedSlot = null;

    const fullDate = `${day} ${this.currentDate.toLocaleString(
      'default',
      {
        month: 'long',
        year: 'numeric'
      }
    )}`;

    this.consultationForm.patchValue({
      bookingDate: fullDate,
      bookingSlot: ''
    });

  }

  selectSlot(slot: string): void {

    this.selectedSlot = slot;

    this.consultationForm.patchValue({
      bookingSlot: slot
    });

  }

  bookAppointment(): void {

    if (!this.selectedDate || !this.selectedSlot) {

      alert('Please select date and time slot');

      return;

    }

    if (this.consultationForm.invalid) {

      this.consultationForm.markAllAsTouched();

      return;

    }

    this.isSubmitting = true;

    this.consultationService
      .bookConsultation(this.consultationForm.value)
      .subscribe({

        next: (response) => {

          this.isSubmitting = false;

          if (response.success) {

            // ===============================================
        // SUCCESS ALERT
        // ===============================================

        this.alertService.showAlert(

          'success',

          'Consultation requested Successfully',

          response?.message ||

          'Thank you for contacting us. Our team will reach out shortly.'
        );

            this.consultationForm.reset();

            this.selectedDate = null;

            this.selectedSlot = null;

          } else {

            this.alertService.showAlert(

              'error',

              'Error',

              response?.message ||

              'Failed to book consultation'

            );

          }

        },

        error: (error) => {

          this.isSubmitting = false;

          console.error(error);

          alert('Something went wrong');

        }

      });

  }

  get f() {
    return this.consultationForm.controls;
  }

}