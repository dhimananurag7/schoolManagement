import { DatePipe } from '@angular/common';
import { Component, EventEmitter, inject, Output, SimpleChanges } from '@angular/core';
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-week-slider',
  imports: [DatePipe, LucideAngularModule],
  templateUrl: './week-slider.component.html',
  styleUrl: './week-slider.component.scss'
})
export class WeekSliderComponent {

  weekCount = 1;
  startDate = new Date(2025, 3, 1);
  endDate = new Date(2025, 3, 7);
  ChevronLeftIcon = ChevronLeft;
  ChevronRightIcon = ChevronRight;
  @Output() weekNumbers = new EventEmitter<Number>();
  private commonService = inject(CommonService)

  nextWeek() {
    this.weekCount++;
    this.shiftWeek(7);
    this.weekNumbers.emit(this.weekCount);
  }

  prevWeek() {
    if (this.weekCount > 1) {
      this.weekCount--;
      this.shiftWeek(-7);
      this.weekNumbers.emit(this.weekCount);
    }
  }

  private shiftWeek(days: number) {
    this.startDate = new Date(this.startDate.getTime() + days * 24 * 60 * 60 * 1000);
    this.endDate = new Date(this.endDate.getTime() + days * 24 * 60 * 60 * 1000);
  }


 


}
