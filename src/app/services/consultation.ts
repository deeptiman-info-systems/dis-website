import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs';
import { AppConstants } from '../components/common/constants/app-constants.const';

@Injectable({
  providedIn: 'root'
})

export class ConsultationService {

  constanst = AppConstants

  private apiUrl =
    this.constanst.CONSULTATION_API_URI;

  constructor(
    private http: HttpClient
  ) {}

  bookConsultation(data: any): Observable<any> {

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<any>(
      this.apiUrl,
      data,
      { headers }
    );

  }

}