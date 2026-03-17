import { Component, computed, inject } from '@angular/core';
import { AdminDataService } from '../../core/services/admin-data.service';

@Component({
  selector: 'app-users-page',
  standalone: true,
  template: `
    <section class="page">
      <div class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">Kullanıcılar</div>
          <h2>Segment, aktivite ve etkileşim sinyalleri üzerinden kullanıcı görünümünü izle.</h2>
          <p>İlk fazda tam kullanıcı yönetimi yerine; mobil deneyimi etkileyen kullanıcı özetlerini, kart sayılarını ve takip yoğunluğunu gösteren bir görünüm sunuyoruz.</p>
        </div>
        <div class="hero-side">
          <div class="hero-stat"><strong>24.560</strong><span>Toplam Kullanıcı</span></div>
          <div class="hero-stat accent"><strong>{{ activeUserCount() }}</strong><span>Aktif Kullanıcı</span></div>
        </div>
      </div>

      <div class="user-grid">
        @for (user of users(); track user.id) {
          <div class="user-card"><strong>{{ user.fullName }}</strong><span>{{ user.summary }}</span></div>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .page { display: grid; gap: 20px; }
      .hero-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); border-radius: var(--radius-xl); padding: 28px; display: grid; grid-template-columns: 1.4fr .8fr; gap: 20px; color: white; }
      .eyebrow { color: #ffb06a; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h2 { margin: 0 0 10px; font-size: 32px; line-height: 1.15; }
      p { margin: 0; color: #d6e3f5; line-height: 1.6; }
      .hero-side { display: grid; gap: 12px; }
      .hero-stat { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); border-radius: 18px; padding: 18px; display: grid; gap: 6px; }
      .hero-stat.accent { background: rgba(255,176,106,0.16); }
      .hero-stat strong { font-size: 28px; }
      .hero-stat span { color: #d6e3f5; font-weight: 700; }
      .user-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .user-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 20px; box-shadow: var(--shadow-card); display: grid; gap: 8px; }
      .user-card strong { color: var(--navy); font-size: 18px; }
      .user-card span { color: var(--text-muted); font-weight: 700; }
    `,
  ],
})
export class UsersPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly users = this.adminData.userSummaries;
  protected readonly activeUserCount = computed(() => this.users().length * 2140);
}
