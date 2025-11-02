
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-super-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './super-admin-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuperAdminLayoutComponent {}
