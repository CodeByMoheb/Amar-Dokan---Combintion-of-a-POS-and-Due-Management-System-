
import { Injectable, inject } from '@angular/core';
import { NotificationService } from './notification.service';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private notificationService = inject(NotificationService);
  
  // A flag to simulate API responses for demonstration
  private shouldFailBakiSale = false;

  // Method to toggle the simulation for demonstration purposes
  toggleBakiSaleFailure(shouldFail: boolean) {
    this.shouldFailBakiSale = shouldFail;
  }

  createBakiSale(saleData: any) {
    console.log('Creating Baki Sale with data:', saleData);

    // Simulate an API call
    const apiCall = this.shouldFailBakiSale 
      ? throwError(() => new Error('Credit limit exceeded')) 
      : of({ success: true, message: 'Baki sale created successfully' }).pipe(delay(1000));

    apiCall.subscribe({
      next: (response) => {
        console.log('API Success:', response);
        this.notificationService.show('বাকি অ্যাড হয়েছে', 'success');
      },
      error: (error) => {
        console.error('API Error:', error);
        this.notificationService.show('ক্রেডিট লিমিট পার হয়েছে!', 'error', 5000);
      }
    });
  }
}
