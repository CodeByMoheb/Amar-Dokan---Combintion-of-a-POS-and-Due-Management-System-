import { ChangeDetectionStrategy, Component, computed, signal, effect, viewChild, ElementRef, AfterViewInit, ChangeDetectorRef, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CheckoutSheetComponent } from '../checkout-sheet/checkout-sheet.component';
import { SaleService } from '../../../services/sale.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-pos',
  standalone: true,
  imports: [RouterLink, CheckoutSheetComponent, FormsModule, CommonModule],
  templateUrl: './pos.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PosComponent implements AfterViewInit {
  private cdr = inject(ChangeDetectorRef);
  private saleService = inject(SaleService);
  private router = inject(Router);
  
  productSearchInput = viewChild<ElementRef>('productSearchInput');

  cart = signal<CartItem[]>([]);
  showCheckout = signal(false);
  
  quickAddProducts = signal([
    { id: 1, name: 'চিনি', price: 140, stock: 25 },
    { id: 2, name: 'ডাল', price: 130, stock: 15 },
    { id: 3, name: 'তেল', price: 180, stock: 30 },
    { id: 4, name: 'লবণ', price: 40, stock: 50 },
    { id: 5, name: 'আটা', price: 65, stock: 20 },
  ]);

  cartTotal = computed(() => {
    return this.cart().reduce((total, item) => total + (item.price * item.quantity), 0);
  });

  ngAfterViewInit() {
    this.productSearchInput()?.nativeElement.focus();
    this.cdr.detectChanges();
  }

  addToCart(product: {id: number, name: string, price: number, stock: number}) {
    const existingItem = this.cart().find(item => item.id === product.id);
    if (existingItem) {
      this.cart.update(cart => cart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item));
    } else {
      const { stock, ...cartProduct } = product;
      this.cart.update(cart => [...cart, {...cartProduct, quantity: 1}]);
    }
  }

  incrementQuantity(itemId: number) {
    this.cart.update(cart => cart.map(item => item.id === itemId ? {...item, quantity: item.quantity + 1} : item));
  }

  decrementQuantity(itemId: number) {
     this.cart.update(cart => {
        const item = cart.find(i => i.id === itemId);
        if (item && item.quantity > 1) {
            return cart.map(i => i.id === itemId ? {...i, quantity: i.quantity - 1} : i);
        }
        return cart.filter(i => i.id !== itemId);
    });
  }

  openCheckout() {
    if (this.cart().length > 0) {
      this.showCheckout.set(true);
    }
  }

  closeCheckout() {
    this.showCheckout.set(false);
  }

  handleCheckout(method: 'cash' | 'bkash' | 'baki') {
    console.log(`Checkout with ${method}`);
    const saleData = {
      items: this.cart(),
      total: this.cartTotal(),
      paymentMethod: method
    };
    
    if (method === 'baki') {
      this.saleService.createBakiSale(saleData);
    } else {
      // Handle cash/bkash sale
      // For demo, just reset
    }

    this.showCheckout.set(false);
    this.cart.set([]);
    
    // For demo, redirect to dashboard after a baki sale attempt
    if(method === 'baki') {
        setTimeout(() => this.router.navigate(['/app/dashboard']), 500);
    }
  }
}
