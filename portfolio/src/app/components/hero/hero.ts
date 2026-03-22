import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit, OnDestroy {
  roles = ['Full Stack Developer', 'UI/UX Enthusiast', 'Creative Coder'];
  currentRoleIndex = 0;
  displayedRole = signal('');
  
  private typingTimer: any;
  private isDeleting = false;
  private charIndex = 0;

  ngOnInit() {
    this.typeEffect();
  }

  ngOnDestroy() {
    clearTimeout(this.typingTimer);
  }

  typeEffect() {
    const currentFullRole = this.roles[this.currentRoleIndex];
    
    if (this.isDeleting) {
      this.displayedRole.set(currentFullRole.substring(0, this.charIndex - 1));
      this.charIndex--;
    } else {
      this.displayedRole.set(currentFullRole.substring(0, this.charIndex + 1));
      this.charIndex++;
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.charIndex === currentFullRole.length) {
      typeSpeed = 2000; // Pause at end of word
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.currentRoleIndex = (this.currentRoleIndex + 1) % this.roles.length;
      typeSpeed = 500; // Pause before new word
    }

    this.typingTimer = setTimeout(() => this.typeEffect(), typeSpeed);
  }
}
