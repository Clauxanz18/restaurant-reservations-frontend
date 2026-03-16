import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { PublicRoutingModule } from './public-routing.module';
import { LandingComponent } from './landing/landing.component';
import { ReservationComponent } from './reservation/reservation.component';
import { ConfirmationComponent } from './confirmation/confirmation.component';

@NgModule({
  declarations: [LandingComponent, ReservationComponent, ConfirmationComponent],
  imports: [SharedModule, FormsModule, PublicRoutingModule]
})
export class PublicModule {}
