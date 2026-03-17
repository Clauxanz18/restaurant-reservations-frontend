import { Component, OnInit, ViewChild } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatSidenav } from '@angular/material/sidenav';
import { AuthService } from '../../core/services/auth.service';
import { RestaurantService } from '../../core/services/restaurant.service';

@Component({
  selector: 'app-staff-layout',
  standalone: false,
  templateUrl: './staff-layout.component.html',
  styleUrls: ['./staff-layout.component.scss']
})
export class StaffLayoutComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  restaurantName = '';
  isMobile = false;
  sidenavMode: 'side' | 'over' = 'side';
  sidenavOpened = true;

  navItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/staff/dashboard' },
    { label: 'Reservations', icon: 'book_online', route: '/staff/reservations' }
  ];

  adminNavItems = [
    { label: 'Restaurant', icon: 'store', route: '/staff/restaurant' },
    { label: 'Sections', icon: 'grid_view', route: '/staff/sections' },
    { label: 'Tables', icon: 'table_restaurant', route: '/staff/tables' }
  ];

  constructor(
    private authService: AuthService,
    private restaurantService: RestaurantService,
    private breakpointObserver: BreakpointObserver
  ) {}

  ngOnInit(): void {
    this.restaurantService.get().subscribe(r => {
      this.restaurantName = r.name;
    });

    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.isMobile = result.matches;
      this.sidenavMode = this.isMobile ? 'over' : 'side';
      this.sidenavOpened = !this.isMobile;
    });
  }

  get isAdminOrManager(): boolean {
    const role = this.authService.getRole();
    return role === 'ADMIN' || role === 'MANAGER';
  }

  logout(): void {
    this.authService.logout();
  }

  onNavClick(): void {
    if (this.isMobile) {
      this.sidenav.close();
    }
  }
}
