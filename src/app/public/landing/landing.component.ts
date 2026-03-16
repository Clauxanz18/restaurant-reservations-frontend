import { Component, OnInit } from '@angular/core';
import { Restaurant } from '../../core/models/restaurant.model';
import { RestaurantService } from '../../core/services/restaurant.service';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit {
  restaurant: Restaurant | null = null;

  constructor(private restaurantService: RestaurantService) {}

  ngOnInit(): void {
    this.restaurantService.get().subscribe({
      next: (restaurant) => this.restaurant = restaurant,
      error: (err) => console.error('Failed to load restaurant info', err)
    });
  }
}
