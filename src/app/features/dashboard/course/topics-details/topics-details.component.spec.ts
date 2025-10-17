import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopicsDetailsComponent } from './topics-details.component';

describe('TopicsDetailsComponent', () => {
  let component: TopicsDetailsComponent;
  let fixture: ComponentFixture<TopicsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicsDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopicsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
