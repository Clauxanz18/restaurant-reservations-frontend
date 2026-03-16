import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { PublicRoutingModule } from './public-routing.module';
import { LandingComponent } from './landing/landing.component';
import { ReservationComponent } from './reservation/reservation.component';

@NgModule({
  declarations: [LandingComponent, ReservationComponent],
  imports: [SharedModule, PublicRoutingModule]
})
export class PublicModule {}
