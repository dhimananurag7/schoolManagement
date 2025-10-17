import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { CourseComponent } from './features/dashboard/course/course.component';
import { FeedComponent } from './features/dashboard/feed/feed.component';
import { PickupComponent } from './features/dashboard/pickup/pickup.component';
import { ChatComponent } from './features/dashboard/chat/chat.component';
import { CourseDetailsComponent } from './features/dashboard/course/course-details/course-details.component';
import { ExamDetailsComponent } from './features/dashboard/course/exam-details/exam-details.component';
import { CourseManagementComponent } from './features/dashboard/course-management/course-management.component';
import { VcrComponent } from './features/dashboard/vcr/vcr.component';
import { GradeManagementComponent } from './features/dashboard/grade-management/grade-management.component';
import { CreateExamComponent } from './features/dashboard/course/create-exam/create-exam.component';
import { ExamTypeComponent } from './features/dashboard/course/exam-type/exam-type.component';

export const routes: Routes = [
    {
        path: '', component: DashboardComponent,
        children: [
            {
                path: 'courses',
                component: CourseComponent,
                children: [
                    {
                        path: '', component: CourseDetailsComponent,

                        children: [
                            { path: 'examType/:weekId', component: ExamTypeComponent },
                            { path: ':courseId/weeks/:weekId/exams/new', component: CreateExamComponent },
                            { path: ':examId/weeks/:weekId/exams/edit', component: CreateExamComponent },
                        ]
                    },
                    { path: 'exam-details/:examId', component: ExamDetailsComponent },

                ]

            },

            { path: 'feeds', component: FeedComponent },
            { path: 'pickups', component: PickupComponent },
            { path: 'chats', component: ChatComponent },
            { path: 'course-management', component: CourseManagementComponent },
            { path: 'vcr', component: VcrComponent },
            { path: 'grade-management', component: GradeManagementComponent },
            { path: '', redirectTo: 'courses', pathMatch: 'full' },
        ]
    },
    { path: '**', redirectTo: '', pathMatch: 'full' }

];
