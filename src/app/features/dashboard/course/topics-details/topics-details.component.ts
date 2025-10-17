import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, inject, Input, SimpleChanges } from '@angular/core';
import { ChipsComponent } from '../../../../shared/components/chips/chips.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from '../../../../core/services/common.service';

@Component({
  selector: 'app-topics-details',
  imports: [NgFor, NgClass, NgIf, ChipsComponent],
  templateUrl: './topics-details.component.html',
  styleUrl: './topics-details.component.scss'
})
export class TopicsDetailsComponent {
  activeTab = 'All';
  tabs = [
    { name: 'All', label: 'All' },
    { name: 'Todo', label: 'Todo', count: 4 },
  ];

  Chips = ['Videos', 'Attachments', 'Assignments', 'Exams'];
  ChipClasses: string = 'bg-white text-sm font-medium  rounded-2xl overflow-hidden cursor-pointer px-2 py-1 border-gray-300 shadow-gray-300 shadow-[0px_2px_0px_0px_rgba(128,128,128,1)] border-3';
  isNotFound: boolean = true;
  @Input() examData: any;
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private commonService = inject(CommonService)
  filterExamData: any = [];
  pendingCount: number = 0;
  private _weekNumbers!: number;

  @Input()
  set weekNumbers(value: any) {
    if (value !== this._weekNumbers) {
      this._weekNumbers = value;
      this.onWeekNumberChange(value);
    }
  }

  get weekNumbers(): number {
    return this._weekNumbers;
  }

  onWeekNumberChange(value: number) {
    if (this.examData) {
      if (this.activeTab == 'Todo') {
        this.filterExamData = this.commonService.filteData(this.examData, this.weekNumbers)
      } else {
        this.filterExamData = this.commonService.filteDataOnlyWeek(this.examData, this.weekNumbers)
      }
      this.pendingCount = this.examData.filter((e: any) => e.toDo === 'pending').length;
    }
  }

  setActiveTab(tabName: string) {
    this.activeTab = tabName;
    if (this.activeTab == 'Todo') {
      this.filterExamData = this.commonService.filteData(this.examData, this.weekNumbers)
    } else {
      this.filterExamData = this.commonService.filteDataOnlyWeek(this.examData, this.weekNumbers)
    }
  }

  examDetails(Id: number) {
    this.router.navigate([`/courses/exam-details/${Id}`])
  }

  examType() {
    const weekNumbers = this.weekNumbers;
    document.body.style.overflow = 'hidden';
    this.router.navigate([`examType/${weekNumbers}`], { relativeTo: this.route });
  }

  ngOnInit() {
    this.pendingCount = this.examData.filter((e: any) => e.toDo === 'pending').length;
    if (this.examData.length > 0) {
      this.isNotFound = false;
      this.filterExamData = this.commonService.filteDataOnlyWeek(this.examData, this.weekNumbers)
    }
  }
}


