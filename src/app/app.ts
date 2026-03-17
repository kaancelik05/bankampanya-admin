import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminDataService } from './core/services/admin-data.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly adminData = inject(AdminDataService);

  constructor() {
    void this.adminData.loadRemoteSnapshot().catch((error) => {
      console.warn('Admin remote snapshot yüklenemedi, local state kullanılmaya devam edilecek.', error);
    });
  }
}
