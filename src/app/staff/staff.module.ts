import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { StaffRoutingModule } from './staff-routing.module';
import { LoginComponent } from './login/login.component';
import { StaffLayoutComponent } from './staff-layout/staff-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CalendarViewComponent } from './dashboard/calendar-view/calendar-view.component';
import { ListViewComponent } from './dashboard/list-view/list-view.component';
import { ReservationsComponent } from './reservations/reservations.component';
import { ReservationDialogComponent } from './reservations/reservation-dialog/reservation-dialog.component';

@NgModule({
  declarations: [
    LoginComponent,
    StaffLayoutComponent,
    DashboardComponent,
    CalendarViewComponent,
    ListViewComponent,
    ReservationsComponent,
    ReservationDialogComponent
  ],
  imports: [
    SharedModule,
    FormsModule,
    StaffRoutingModule
  ]
})
export class StaffModule {}
