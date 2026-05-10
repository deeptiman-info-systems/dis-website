import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-consultation',
  imports: [DatePipe],
  templateUrl: './consultation.html',
  styleUrl: './consultation.scss',
})
export class Consultation implements OnInit {

  currentDate: Date = new Date();

  days: number[] = [];
  blankDays: number[] = [];

  selectedDate: number | null = null;
  selectedSlot: string | null = null;

  timeSlots: string[] = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM'
  ];

  ngOnInit(): void {
    this.generateCalendar();
  }

  generateCalendar(): void {

    this.days = [];
    this.blankDays = [];

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const lastDate = new Date(year, month + 1, 0).getDate();

    // Blank spaces
    for (let i = 0; i < firstDay; i++) {
      this.blankDays.push(i);
    }

    // Dates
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

    this.generateCalendar();

  }

  selectDate(day: number): void {

    this.selectedDate = day;

    // Reset slot when date changes
    this.selectedSlot = null;

  }

  selectSlot(slot: string): void {

    this.selectedSlot = slot;

  }

  bookAppointment(): void {

    if (!this.selectedDate || !this.selectedSlot) {

      alert('Please select date and time slot');

      return;

    }

    alert(
      `Consultation booked on ${this.selectedDate} ${this.currentDate.toLocaleString('default', {
        month: 'long',
        year: 'numeric'
      })} at ${this.selectedSlot}`
    );

  }

}
