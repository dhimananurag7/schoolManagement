import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LucideAngularModule} from 'lucide-angular';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard',
  imports: [LucideAngularModule, RouterOutlet, SidebarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  standalone:true
})
export class DashboardComponent {
}
