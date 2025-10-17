import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Slash } from 'lucide-angular';

@Component({
  selector: 'app-breadcrumb',
  imports: [LucideAngularModule, RouterLink, NgIf],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss'
})
export class BreadcrumbComponent {
 readonly SlashIcon = Slash;
  @Input() data!: {
    url: string,
    text: string,
    SlashIcon: string,
  };
}
