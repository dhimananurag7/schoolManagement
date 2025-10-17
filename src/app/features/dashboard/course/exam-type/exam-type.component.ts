import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-exam-type',
  imports: [LucideAngularModule],
  templateUrl: './exam-type.component.html',
  styleUrl: './exam-type.component.scss'
})
export class ExamTypeComponent {
  XIcon = X;
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  close() {
    document.body.style.overflow = 'auto';
    this.router.navigate(['../'], { relativeTo: this.route });
  }
  createExam(CourseId: number) {
    let week = this.route.snapshot.paramMap.get('weekId')!;
    // Show modal

    // Disable background scroll
    document.body.style.overflow = 'hidden';
    this.router.navigate([`/courses/${CourseId}/weeks/${week}/exams/new`])
  }
}
