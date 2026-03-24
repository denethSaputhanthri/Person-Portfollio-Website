import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular / TypeScript', level: 90 },
        { name: 'React / Next.js', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'HTML5 & CSS3', level: 95 }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js / Express', level: 80 },
        { name: 'Python / Django', level: 75 },
        { name: 'RESTful APIs', level: 90 },
        { name: 'GraphQL', level: 70 }
      ]
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'Docker', level: 75 },
        { name: 'Git & CI/CD', level: 85 }
      ]
    }
  ];
}
