
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BakiCustomer {
  id: number;
  name: string;
  dueAmount: number;
  lastContacted: string;
}

@Component({
  selector: 'app-baki-collection-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './baki-collection-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BakiCollectionListComponent {
  customers = signal<BakiCustomer[]>([
    { id: 1, name: 'করিম সাহেব', dueAmount: 2500, lastContacted: '2 দিন আগে' },
    { id: 2, name: 'রহিম স্টোর', dueAmount: 1520, lastContacted: 'গতকাল' },
    { id: 3, name: 'সালাম ভাই', dueAmount: 850, lastContacted: '5 দিন আগে' },
  ]);
}
