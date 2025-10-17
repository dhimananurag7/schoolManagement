import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-topic-card',
  imports: [],
  templateUrl: './topic-card.component.html',
  styleUrl: './topic-card.component.scss'
})
export class TopicCardComponent {
  @Input() data!: {
    title: string,
    subtitle: string,
    completedCount: number,
    totalCount: number,
    image: string,
  };
}
