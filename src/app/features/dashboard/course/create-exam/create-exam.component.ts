import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Calendar, Clock8, LucideAngularModule, X } from 'lucide-angular';
import { Validators, NonNullableFormBuilder, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonService } from '../../../../core/services/common.service';

@Component({
  selector: 'app-create-exam',
  imports: [LucideAngularModule, NgFor, ReactiveFormsModule, NgIf, NgClass],
  providers: [CommonService],
  templateUrl: './create-exam.component.html',
  styleUrl: './create-exam.component.scss'
})
export class CreateExamComponent {
  readonly XIcon = X;
  readonly Clock8Icon = Clock8;
  readonly CalendarIcon = Calendar;
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(NonNullableFormBuilder);
  private commonService = inject(CommonService);
  courseId: any = '';
  AddExamForm = this.fb.group(
    {
      title: this.fb.control('', {
        validators: [Validators.required],
      }),
      description: this.fb.control('', {
        validators: [Validators.maxLength(500)],
      }),
      startDate: this.fb.control('', {
        validators: [Validators.required],
      }),
      startTime: this.fb.control('', {
        validators: [Validators.required],
      }),
      dueDate: this.fb.control('', {
        validators: [Validators.required],
      }),
      dueTime: this.fb.control('', {
        validators: [Validators.required],
      }),
      duration: this.fb.control('', {
        validators: [Validators.required],
      }),
      attempts: this.fb.control(0, {
        validators: [Validators.required, Validators.min(1)],
      }),
      correctAnswer: this.fb.control('', {
        validators: [Validators.required],
      })
    },
    {
      validators: this.dateValidator // <-- Add the group-level validator here
    }
  );

  dateValidator(group: AbstractControl): ValidationErrors | null {
    const startDate = group.get('startDate')?.value;
    const dueDate = group.get('dueDate')?.value;
    if (!startDate || !dueDate) return null;
    const start = new Date(startDate);
    const due = new Date(dueDate);
    return due > start ? null : { dueBeforeStart: true };
  }

  ngOnInit() {
    var ExamData: any = this.commonService.getItem('Exam');
    this.courseId = this.route.snapshot.paramMap.get('examId')! == null ? "" : this.route.snapshot.paramMap.get('examId')!;
    if (ExamData) {
      ExamData.forEach((e: any) => {
        if (e.Id == this.courseId) {
          this.AddExamForm.patchValue({
            title: e.title,
            description: e.description,
            startDate: e.startDate,
            startTime: e.startTime,
            dueDate: e.dueDate,
            dueTime: e.dueTime,
            duration: e.duration,
            attempts: e.attempts,
            correctAnswer: e.correctAnswer
          })
        }
      });
    }
  }

  get f() {
    return this.AddExamForm.controls;
  }

  onSubmit(): void {
    var ExamData: any = this.commonService.getItem('Exam');
    const UniqeKey = this.generateUniqueKey()
    let week = this.route.snapshot.paramMap.get('weekId')!;
    if (this.AddExamForm.valid) {
      if (this.courseId != '') {
        let formData = this.AddExamForm.value;
        if (ExamData == null) {
          this.commonService.setItem("Exam", [formData]);
        } else {
          const result = ExamData.map((e: any) => {
            if (e.Id == this.courseId) {
              return {
                title: this.AddExamForm.value.title,
                description: this.AddExamForm.value.description,
                startDate: this.AddExamForm.value.startDate,
                startTime: this.AddExamForm.value.startTime,
                dueDate: this.AddExamForm.value.dueDate,
                dueTime: this.AddExamForm.value.dueTime,
                duration: this.AddExamForm.value.duration,
                attempts: this.AddExamForm.value.attempts,
                correctAnswer: this.AddExamForm.value.correctAnswer,
                Id: e.Id,
                Week: e.Week,
                toDo: e.toDo
              }
            }
            return e;
          });
          this.commonService.setItem("Exam", result)
        }
        document.body.style.overflow = 'auto';
        this.examDetailPage(this.courseId);

      } else {
        let formData = { ...this.AddExamForm.value, Id: UniqeKey, Week: week, toDo: 'pending' }
        if (ExamData == null) {
          this.commonService.setItem("Exam", [formData]);
        } else {
          ExamData.push(formData)
          this.commonService.setItem("Exam", ExamData)
        }
        document.body.style.overflow = 'auto';
        this.examDetailPage(UniqeKey);
      }
    } else {
      this.AddExamForm.markAllAsTouched();
    }
  }

  showPicker(event: Event) {
    const input = event.target as HTMLInputElement;
    input.showPicker?.();
  }

  selectedAttempts(n: number) {
    this.AddExamForm.patchValue({
      attempts: n
    })
  }

  generateUniqueKey(prefix: string = 'EXAM'): string {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }

  examDetailPage(Id: any) {
    this.router.navigate([`courses/exam-details/${Id}`]);
  }

  close() {
    document.body.style.overflow = 'auto';
    this.router.navigate(['/courses/examType'], { relativeTo: this.route });
  }
}


