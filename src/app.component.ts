
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { CustomSnackbarComponent } from './components/shared/custom-snackbar/custom-snackbar.component';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [RouterOutlet, CustomSnackbarComponent, AsyncPipe]
})
export class AppComponent {
  notificationService = inject(NotificationService);
  notification = this.notificationService.notification;
}
