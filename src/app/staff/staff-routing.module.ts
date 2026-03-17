import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { StaffLayoutComponent } from './staff-layout/staff-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ReservationsComponent } from './reservations/reservations.component';
import { RestaurantSettingsComponent } from './restaurant-settings/restaurant-settings.component';
import { SectionsComponent } from './sections/sections.component';
import { TablesComponent } from './tables/tables.component';
import { authGuard } from '../core/guards/auth.guard';
import { roleGuard } from '../core/guards/role.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: StaffLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'reservations', component: ReservationsComponent },
      { path: 'restaurant', component: RestaurantSettingsComponent, canActivate: [roleGuard('ADMIN', 'MANAGER')] },
      { path: 'sections', component: SectionsComponent, canActivate: [roleGuard('ADMIN', 'MANAGER')] },
      { path: 'tables', component: TablesComponent, canActivate: [roleGuard('ADMIN', 'MANAGER')] },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StaffRoutingModule {}
