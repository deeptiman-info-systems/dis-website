import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-it-staffing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterLink
],
  templateUrl: './it-staffing.html',
  styleUrls: ['./it-staffing.scss']
})
export class ItStaffingComponent {

  statistics = [
    {
      icon: 'groups',
      value: '500+',
      label: 'Skilled Technology Professionals'
    },
    {
      icon: 'domain',
      value: '150+',
      label: 'Businesses Supported'
    },
    {
      icon: 'schedule',
      value: '48 Hrs',
      label: 'Average Candidate Delivery'
    },
    {
      icon: 'public',
      value: '10+',
      label: 'Technology Domains Covered'
    }
  ];

  services = [
    {
      icon: 'person_search',
      title: 'Contract IT Staffing',
      description:
        'Quickly onboard experienced software engineers and IT specialists for short-term projects.'
    },
    {
      icon: 'groups',
      title: 'Dedicated Development Teams',
      description:
        'Build scalable remote engineering teams aligned with your project goals.'
    },
    {
      icon: 'badge',
      title: 'Permanent Recruitment',
      description:
        'Hire top-tier technology professionals for long-term organizational growth.'
    },
    {
      icon: 'hub',
      title: 'Offshore Development Support',
      description:
        'Reduce operational costs with our high-quality offshore staffing solutions.'
    }
  ];

  technologies = [
    'Java',
    'Spring Boot',
    'Angular',
    'React',
    'Node.js',
    '.NET',
    'Python',
    'AWS',
    'Azure',
    'DevOps',
    'AI/ML',
    'Mobile Development',
    'Cloud Computing',
    'UI/UX Design'
  ];

  benefits = [
    {
      icon: 'speed',
      title: 'Faster Hiring',
      description:
        'Quick access to pre-screened and experienced IT professionals.'
    },
    {
      icon: 'workspace_premium',
      title: 'Quality Talent',
      description:
        'Carefully evaluated candidates with strong technical expertise.'
    },
    {
      icon: 'savings',
      title: 'Cost Effective',
      description:
        'Reduce recruitment costs and optimize workforce scalability.'
    },
    {
      icon: 'support_agent',
      title: 'Dedicated Support',
      description:
        'Continuous support throughout the hiring lifecycle.'
    }
  ];

}