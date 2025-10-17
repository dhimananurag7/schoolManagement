import { NgFor } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LucideAngularModule, ChevronRight } from 'lucide-angular';
import { BreadcrumbComponent } from '../../../../shared/components/breadcrumb/breadcrumb.component';
import { ChipsComponent } from '../../../../shared/components/chips/chips.component';
import { PageTitleComponent } from '../../../../shared/components/page-title/page-title.component';
import { ProgressBarCardComponent } from '../../../../shared/components/progress-bar-card/progress-bar-card.component';
import { TopicCardComponent } from '../../../../shared/components/topic-card/topic-card.component';
import { WeekSliderComponent } from '../../../../shared/components/week-slider/week-slider.component';
import { TopicsDetailsComponent } from '../topics-details/topics-details.component';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { CommonService } from '../../../../core/services/common.service';

@Component({
  selector: 'app-course-details',
  imports: [PageTitleComponent, BreadcrumbComponent, ProgressBarCardComponent, ChipsComponent, NgFor, LucideAngularModule, TopicCardComponent, WeekSliderComponent, TopicsDetailsComponent, RouterOutlet],
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.scss'
})
export class CourseDetailsComponent {
  Chips = ['Level 1', 'Class 02'];
  ChipClasses: string = 'px-2 bg-orange-50 hover:bg-blue-50 text-sm font-medium border-1 border-gray-200 rounded-2xl overflow-hidden cursor-pointer';
  readonly ChevronRightIcon = ChevronRight;
  title: string = 'Course Details'
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  weeks: number = 1;
  allExamData: any = [];
  private commonService = inject(CommonService);
  TopicCards = [
    {
      title: 'Videos',
      subtitle: 'Watched',
      completedCount: 14,
      totalCount: 33,
      image: 'images/video.svg',
    },
    {
      title: 'Attachments',
      subtitle: 'Opened',
      completedCount: 80,
      totalCount: 102,
      image: 'images/attachments.svg',
    },
    {
      title: 'Assignments',
      subtitle: 'Submitted',
      completedCount: 44,
      totalCount: 55,
      image: 'images/assignments.svg',
    },
    {
      title: 'Exams',
      subtitle: 'Submitted',
      completedCount: 28,
      totalCount: 36,
      image: 'images/exams.svg',
    },
  ];

  breadCrumbs = [
    {
      url: '/courses',
      text: 'Course',
      SlashIcon: 'Slash',
    },
    {
      url: '',
      text: 'Course Details',
      SlashIcon: '',
    }
  ]

  recevieWeek(event: any) {
    this.weeks = event;
  }

  ngOnInit() {
    this.init()
  }

  init() {
    this.allExamData = []
    let examId = this.route.snapshot.paramMap.get('examId')!;
    var ExamData: any = this.commonService.getItem('Exam');
    if (ExamData == null) {
    } else {
      this.allExamData = ExamData;
    }
  }

}
