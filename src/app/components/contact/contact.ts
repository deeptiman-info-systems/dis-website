
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from "@angular/material/card";
import { AppConstants } from '../common/constants/app-constants.const';
import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-contact',
standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    FormsModule
    
],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

  constants = AppConstants;
  constructor(private http: HttpClient) {}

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

  submitForm(event: any) {

    event.preventDefault();

      this.http.post(
      this.constants.CONTACT_FORM_URI,
      this.contact
    ).subscribe((response: any) => {

      alert(response.message);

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

    });

  }

}