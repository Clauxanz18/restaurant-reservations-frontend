export interface RestaurantTable {
  id: number;
  sectionId: number;
  restaurantId: number;
  tableNumber: string;
  capacity: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
