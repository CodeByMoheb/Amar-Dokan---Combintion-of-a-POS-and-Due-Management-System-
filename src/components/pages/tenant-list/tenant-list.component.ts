
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface Tenant {
  name: string;
  ownerEmail: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-tenant-list',
  standalone: true,
  imports: [],
  templateUrl: './tenant-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TenantListComponent {
  tenants = signal<Tenant[]>([
    { name: 'Baba\'s General Store', ownerEmail: 'baba@example.com', status: 'Active' },
    { name: 'Mayer Doa Enterprise', ownerEmail: 'ma@example.com', status: 'Active' },
    { name: 'Vai Vai Store', ownerEmail: 'vai@example.com', status: 'Inactive' },
  ]);
}
