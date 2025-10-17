import { Component, inject } from '@angular/core';
import { PageTitleComponent } from '../../../../shared/components/page-title/page-title.component';
import { BreadcrumbComponent } from '../../../../shared/components/breadcrumb/breadcrumb.component';
import { NgClass, NgFor } from '@angular/common';
import { CommonService } from '../../../../core/services/common.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EllipsisVertical, FilePenLine, LucideAngularModule, Send, Trash2 } from 'lucide-angular';

@Component({
  selector: 'app-exam-details',
  imports: [PageTitleComponent, BreadcrumbComponent, NgFor, LucideAngularModule, NgClass],
  templateUrl: './exam-details.component.html',
  styleUrl: './exam-details.component.scss'
})
export class ExamDetailsComponent {
  title: string = 'Exam Details'
  private commonService = inject(CommonService);
  private route = inject(ActivatedRoute);
  currentExamData: any = [];
  private router = inject(Router);
  readonly EllipsisVerticalIcon = EllipsisVertical;
  readonly Trash2Icon = Trash2
  readonly SendIcon = Send
  readonly FilePenLineIcon = FilePenLine
  breadCrumbs = [
    {
      url: '/courses',
      text: 'Course',
      SlashIcon: 'Slash',
    },
    {
      url: '/courses/exam-details',
      text: 'Course Details',
      SlashIcon: 'Slash',
    },
    {
      url: '',
      text: 'Exam Details',
      SlashIcon: '',
    }
  ]

  ngOnInit() {
    this.init()
  }

  init() {
    this.currentExamData = []
    let examId = this.route.snapshot.paramMap.get('examId')!;
    var ExamData: any = this.commonService.getItem('Exam');
    if (ExamData == null) {
      this.router.navigate([`courses`]);
    } else {
      let data = ExamData.filter((ele: any) => ele.Id === examId)
      if (data.length < 1) {
        this.router.navigate([`courses`]);
      } else {
        this.currentExamData = data;
      }
    }
  }

  handleAction(id: any, type: any) {
    var ExamData: any = this.commonService.getItem('Exam');
    if (type == 'completed') {
      let isStatusChange: boolean = false;
      ExamData = ExamData.map((item: any) => {
        if (item.Id === id && item.toDo != 'completed') {
          isStatusChange = true;
          return { ...item, toDo: 'completed' }
        }
        return item;
      });
      if (isStatusChange) {
        this.commonService.setItem('Exam', ExamData)
        alert('Exam Details Succesfully Completed!!!')
        this.router.navigate([`courses`]);
      } else {
        alert('Exam Details Already Completed!!!')
      }
    } else if (type == 'edit') {
      ExamData.filter((item: any) => {
        if (item.Id === id) {
          document.body.style.overflow = 'hidden';
          this.router.navigate([`/courses/${item.Id}/weeks/${item.Week}/exams/edit`])
        }
      })
    } else if (type == 'delete') {
      let restExamData = ExamData.filter((item: any) => item.Id !== id)
      this.commonService.setItem('Exam', restExamData)
      alert('Exam Deleted Successfully');
      this.router.navigate([`courses`]);
    }
  }
}
