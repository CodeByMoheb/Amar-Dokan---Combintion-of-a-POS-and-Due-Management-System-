
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-business-owner-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './business-owner-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BusinessOwnerLayoutComponent {}
