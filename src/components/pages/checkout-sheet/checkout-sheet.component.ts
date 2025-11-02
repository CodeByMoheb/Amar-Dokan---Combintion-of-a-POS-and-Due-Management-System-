
import { ChangeDetectionStrategy, Component, output, input } from '@angular/core';

@Component({
  selector: 'app-checkout-sheet',
  standalone: true,
  imports: [],
  templateUrl: './checkout-sheet.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutSheetComponent {
  totalAmount = input.required<number>();
  close = output<void>();
  checkout = output<'cash' | 'bkash' | 'baki'>();

  onClose() {
    this.close.emit();
  }
  
  onCheckout(method: 'cash' | 'bkash' | 'baki') {
    this.checkout.emit(method);
  }
}
