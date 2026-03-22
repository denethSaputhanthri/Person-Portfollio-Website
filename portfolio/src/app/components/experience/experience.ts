import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Briefcase, GraduationCap } from 'lucide-angular';

@Component({
  selector: 'app-experience',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  readonly BriefcaseIcon = Briefcase;
  readonly GraduationCapIcon = GraduationCap;

  timeline = [
    {
      type: 'work',
      title: 'Senior Frontend Engineer',
      organization: 'TechFlow Innovations',
      date: '2021 - Present',
      description: 'Lead the frontend development of complex enterprise web applications using Angular and RxJS. Improved core web vitals by 40%.'
    },
    {
      type: 'work',
      title: 'Full Stack Developer',
      organization: 'Digital Creations Agency',
      date: '2019 - 2021',
      description: 'Developed scalable backend services with Node.js and built responsive user interfaces using React and Tailwind CSS.'
    },
    {
      type: 'education',
      title: 'B.S. in Computer Science',
      organization: 'University of Technology',
      date: '2015 - 2019',
      description: 'Specialized in Software Engineering and Human-Computer Interaction. Graduated with Honors.'
    }
  ];
}
