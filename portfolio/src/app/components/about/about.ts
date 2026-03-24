import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Download, User, Code, Smartphone } from 'lucide-angular';

@Component({
  selector: 'app-about',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly DownloadIcon = Download;
  readonly UserIcon = User;
  readonly CodeIcon = Code;
  readonly SmartphoneIcon = Smartphone;
}
