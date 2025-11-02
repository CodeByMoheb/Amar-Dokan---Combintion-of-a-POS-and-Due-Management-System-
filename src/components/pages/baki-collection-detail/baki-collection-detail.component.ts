
import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-baki-collection-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './baki-collection-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BakiCollectionDetailComponent {
  private route = inject(ActivatedRoute);

  // Mock data; in a real app, fetch this based on route param
  customer = signal({
    id: this.route.snapshot.paramMap.get('id'),
    name: 'করিম সাহেব',
    phone: '01700000000',
    totalBaki: 2500,
    activities: [
      { date: '2024-07-28', note: 'ফোন দেওয়া হয়েছিল, ধরেননি।' },
      { date: '2024-07-25', note: '১০০০ টাকা দিয়েছেন।' }
    ]
  });

  get telLink(): string {
    return `tel:${this.customer().phone}`;
  }

  get smsLink(): string {
    const message = `Dear ${this.customer().name}, your due amount is ${this.customer().totalBaki} BDT.`;
    return `sms:${this.customer().phone}?body=${encodeURIComponent(message)}`;
  }
}
