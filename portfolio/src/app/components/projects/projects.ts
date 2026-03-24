import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Github, ExternalLink } from 'lucide-angular';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly GithubIcon = Github;
  readonly ExternalLinkIcon = ExternalLink;

  projects = [
    {
      title: 'Neon E-Commerce',
      description: 'A modern e-commerce platform with a dark futuristic theme, featuring real-time inventory management and secure payment processing.',
      image: 'bg-gradient-to-br from-purple-800 to-indigo-900', // Placeholder using gradient since no external images are guaranteed
      techStack: ['Angular', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      githubLink: '#',
      liveLink: '#'
    },
    {
      title: 'Crypto Dashboard',
      description: 'Real-time cryptocurrency tracking dashboard with glassmorphism UI, interactive charts, and portfolio management.',
      image: 'bg-gradient-to-br from-cyan-800 to-blue-900',
      techStack: ['React', 'Firebase', 'Chart.js'],
      githubLink: '#',
      liveLink: '#'
    },
    {
      title: 'AI Image Generator',
      description: 'A web application that interfaces with OpenAI\'s DALL-E to generate custom images based on text prompts.',
      image: 'bg-gradient-to-br from-pink-800 to-rose-900',
      techStack: ['Next.js', 'OpenAI API', 'Tailwind CSS'],
      githubLink: '#',
      liveLink: '#'
    }
  ];
}
