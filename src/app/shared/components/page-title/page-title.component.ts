import { Component, Input } from '@angular/core';
import { ChevronLeft, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-page-title',
  imports: [LucideAngularModule],
  templateUrl: './page-title.component.html',
  styleUrl: './page-title.component.scss'
})
export class PageTitleComponent {
  @Input() title!: string;
  readonly ChevronLeftIcon = ChevronLeft;
}
