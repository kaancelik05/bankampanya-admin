import { UpperCasePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminEmptyStateComponent } from '../../shared/ui/admin-empty-state.component';
import { AdminFilterChipComponent } from '../../shared/ui/admin-filter-chip.component';
import { AdminSearchFieldComponent } from '../../shared/ui/admin-search-field.component';
import { AdminStatCardComponent } from '../../shared/ui/admin-stat-card.component';
import { AdminStatusPillComponent } from '../../shared/ui/admin-status-pill.component';
import { AdminToolbarComponent } from '../../shared/ui/admin-toolbar.component';

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [
    UpperCasePipe,
    RouterLink,
    AdminStatCardComponent,
    AdminEmptyStateComponent,
    AdminFilterChipComponent,
    AdminSearchFieldComponent,
    AdminStatusPillComponent,
    AdminToolbarComponent,
  ],
  template: `
    <section class="page">
      <div class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">Bildirim Yönetimi</div>
          <h2>Kullanıcıya gidecek mesajları daha kontrollü ve tutarlı şekilde yönet.</h2>
          <p>Kampanya, takip, kredi ve AI yönlendirmelerine ait bildirim içeriklerini; ton, CTA ve hedef route bazında planla ve gözden geçir.</p>
        </div>
        <div class="hero-side">
          <div class="hero-stat"><strong>{{ draftCount() }}</strong><span>Bekleyen Bildirim</span></div>
          <div class="hero-stat accent"><strong>{{ liveCount() }}</strong><span>Yayın Hazır</span></div>
        </div>
      </div>

      <app-admin-toolbar>
        <div toolbar-left>
          <app-admin-search-field [value]="searchTerm()" (valueChange)="onSearch($event)" placeholder="Başlık, tip veya CTA ara"></app-admin-search-field>
          <div class="filters-row">
            <app-admin-filter-chip label="Tümü" [active]="activeFilter() === 'all'" (chipClick)="setFilter('all')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Campaign" [active]="activeFilter() === 'campaign'" (chipClick)="setFilter('campaign')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Tracking" [active]="activeFilter() === 'tracking'" (chipClick)="setFilter('tracking')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Credit" [active]="activeFilter() === 'credit'" (chipClick)="setFilter('credit')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Assistant" [active]="activeFilter() === 'assistant'" (chipClick)="setFilter('assistant')"></app-admin-filter-chip>
          </div>
        </div>
        <div toolbar-right>
          <button class="ghost-btn">Taslaklar</button>
          <a routerLink="/notifications/new" class="primary-btn">Yeni Bildirim</a>
        </div>
      </app-admin-toolbar>

      <div class="summary-grid">
        <app-admin-stat-card label="En yoğun tip" [value]="topType()" meta="Aksiyon odaklı güncellemeler"></app-admin-stat-card>
        <app-admin-stat-card label="En sık CTA" [value]="topCta()" meta="Mobil yönlendirme yüksek"></app-admin-stat-card>
        <app-admin-stat-card label="Editoryal not" value="Bildirim başlıkları kısa, CTA metinleri net ve hedef route ile tutarlı olmalı." meta="Push ve uygulama içi akış beraber düşünülmeli" [accent]="true"></app-admin-stat-card>
      </div>

      <div class="notification-list">
        @if (filteredNotifications().length === 0) {
          <app-admin-empty-state message="Seçilen filtrelerle eşleşen bildirim bulunamadı."></app-admin-empty-state>
        } @else {
          @for (notification of filteredNotifications(); track notification.id) {
            <article class="notification-card">
              <div class="card-top-row">
                <div>
                  <div class="card-type">{{ notification.type | uppercase }}</div>
                  <h3>{{ notification.title }}</h3>
                </div>
                <app-admin-status-pill [label]="notification.status === 'live' ? 'Yayında' : 'Taslak'" [tone]="notification.status === 'live' ? 'success' : 'warning'"></app-admin-status-pill>
              </div>
              <p>{{ notification.body }}</p>
              <div class="card-footer">
                <div class="meta-group">
                  <span class="meta-label">CTA</span>
                  <strong>{{ notification.ctaLabel }}</strong>
                </div>
                <div class="meta-group align-right">
                  <span class="meta-label">Route</span>
                  <strong>{{ notification.route }}</strong>
                </div>
              </div>
              <a [routerLink]="['/notifications', notification.id]" class="row-link">Düzenle</a>
            </article>
          }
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
      .toolbar-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); box-shadow: var(--shadow-card); padding: 20px; display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; }
      .toolbar-left { display: grid; gap: 14px; flex: 1; }
      .search-field { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface-alt); }
      .search-field span { color: var(--primary); font-weight: 900; }
      .search-field input { border: none; outline: none; background: transparent; width: 100%; color: var(--navy); }
      .filters-row { display: flex; gap: 10px; flex-wrap: wrap; }
      .filter-chip { border: 1px solid var(--border); background: var(--surface); color: var(--navy); border-radius: 999px; padding: 10px 14px; font-weight: 700; }
      .filter-chip.active { background: var(--primary); border-color: var(--primary); color: white; }
      .toolbar-right { display: flex; gap: 10px; }
      .ghost-btn, .primary-btn { padding: 12px 16px; border-radius: 14px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
      .ghost-btn { border: 1px solid var(--border); background: var(--surface); color: var(--navy); }
      .primary-btn { border: none; background: var(--primary); color: white; }
      .summary-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .summary-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 20px; box-shadow: var(--shadow-card); display: grid; gap: 8px; }
      .summary-label { color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .summary-value { color: var(--navy); font-size: 22px; font-weight: 900; line-height: 1.3; }
      .summary-meta { color: var(--text-muted); font-weight: 700; }
      .notification-list { display: grid; gap: 16px; }
      .notification-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 22px; display: grid; gap: 14px; box-shadow: var(--shadow-card); }
      .card-top-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
      .card-type { color: var(--primary); font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h3 { margin: 0; color: var(--navy); font-size: 22px; line-height: 1.25; }
      .notification-card p { color: var(--text-muted); }
      .status-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 76px; padding: 8px 10px; border-radius: 999px; font-style: normal; font-size: 12px; font-weight: 800; }
      .status-pill.live { background: #eaf9ef; color: var(--success); }
      .status-pill.draft { background: var(--primary-soft); color: var(--primary); }
      .card-footer { display: flex; justify-content: space-between; gap: 16px; padding-top: 12px; border-top: 1px solid var(--border); }
      .row-link { color: var(--primary); font-weight: 800; justify-self: flex-start; }
      .meta-group { display: grid; gap: 4px; }
      .meta-group.align-right { text-align: right; }
      .meta-label { color: var(--text-muted); font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .meta-group strong { color: var(--navy); font-size: 14px; }
      .empty-state { padding: 28px 20px; color: var(--text-muted); font-weight: 700; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); }
    `,
  ],
})
export class NotificationsPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly notifications = this.adminData.notifications;
  protected readonly liveCount = this.adminData.liveNotificationCount;
  protected readonly draftCount = this.adminData.draftNotificationCount;

  protected readonly searchTerm = signal('');
  protected readonly activeFilter = signal<'all' | 'campaign' | 'tracking' | 'credit' | 'assistant'>('all');

  protected readonly filteredNotifications = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.notifications().filter((notification) => {
      const matchesQuery =
        !query ||
        notification.title.toLowerCase().includes(query) ||
        notification.type.toLowerCase().includes(query) ||
        notification.ctaLabel.toLowerCase().includes(query);

      const matchesFilter = this.activeFilter() === 'all' || notification.type === this.activeFilter();

      return matchesQuery && matchesFilter;
    });
  });

  protected readonly topType = computed(() => {
    const first = this.filteredNotifications()[0];
    return first?.type ? first.type.charAt(0).toUpperCase() + first.type.slice(1) : '-';
  });

  protected readonly topCta = computed(() => this.filteredNotifications()[0]?.ctaLabel ?? '-');

  protected onSearch(value: string) {
    this.searchTerm.set(value);
  }

  protected setFilter(filter: 'all' | 'campaign' | 'tracking' | 'credit' | 'assistant') {
    this.activeFilter.set(filter);
  }
}
