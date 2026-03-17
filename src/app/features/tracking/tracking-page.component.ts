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
  selector: 'app-tracking-page',
  standalone: true,
  imports: [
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
          <div class="eyebrow">Takip Yapıları</div>
          <h2>Progressive kampanyaların kural ve ilerleme yapısını düzenle.</h2>
          <p>Mobil takip deneyimini yöneten requirement, next action, progress target ve statü akışlarını tek panelden daha kontrollü şekilde yönet.</p>
        </div>
        <div class="hero-side">
          <div class="hero-stat"><strong>{{ activeCount() }}</strong><span>Aktif Tracking Kurgusu</span></div>
          <div class="hero-stat accent"><strong>{{ nearCompleteCount() }}</strong><span>Tamamlanmaya Yakın</span></div>
        </div>
      </div>

      <app-admin-toolbar>
        <div toolbar-left>
          <app-admin-search-field [value]="searchTerm()" (valueChange)="onSearch($event)" placeholder="Başlık, banka veya tracking status ara"></app-admin-search-field>
          <div class="filters-row">
            <app-admin-filter-chip label="Tümü" [active]="activeFilter() === 'all'" (chipClick)="setFilter('all')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Aktif" [active]="activeFilter() === 'active'" (chipClick)="setFilter('active')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Yakın Tamamlanan" [active]="activeFilter() === 'near-complete'" (chipClick)="setFilter('near-complete')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Tamamlanan" [active]="activeFilter() === 'completed'" (chipClick)="setFilter('completed')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Progressive" [active]="activeFilter() === 'progressive'" (chipClick)="setFilter('progressive')"></app-admin-filter-chip>
          </div>
        </div>
        <div toolbar-right>
          <button class="ghost-btn">Şablonlar</button>
          <a routerLink="/tracking/new" class="primary-btn">Yeni Tracking Yapısı</a>
        </div>
      </app-admin-toolbar>

      <div class="summary-grid">
        <app-admin-stat-card label="En kritik alan" value="Next Action" meta="Mobil takip ekranını doğrudan etkiler"></app-admin-stat-card>
        <app-admin-stat-card label="En güçlü banka" [value]="topBank()" meta="Çok adımlı kampanya sayısı yüksek"></app-admin-stat-card>
        <app-admin-stat-card label="Editoryal not" value="Requirement metinleri kısa, takip adımları net ve kullanıcıyı eyleme çağıran biçimde yazılmalı." meta="Progressive kampanyalarda metin kalitesi UX için kritiktir" [accent]="true"></app-admin-stat-card>
      </div>

      <div class="tracking-list">
        @if (filteredTracking().length === 0) {
          <app-admin-empty-state message="Seçilen filtrelerle eşleşen tracking yapısı bulunamadı."></app-admin-empty-state>
        } @else {
          @for (trackingItem of filteredTracking(); track trackingItem.id) {
            <article class="tracking-card">
              <div class="card-top-row">
                <div>
                  <div class="card-type">{{ cardLabel(trackingItem.status) }}</div>
                  <h3>{{ trackingItem.title }}</h3>
                </div>
                <app-admin-status-pill [label]="trackingItem.progressText" [tone]="trackingItem.status === 'near-complete' ? 'warning' : 'neutral'"></app-admin-status-pill>
              </div>
              <p>{{ trackingItem.description }}</p>
              <div class="detail-grid">
                <div class="detail-card"><span>Requirement</span><strong>{{ trackingItem.requirementText }}</strong></div>
                <div class="detail-card"><span>Next Action</span><strong>{{ trackingItem.nextActionText }}</strong></div>
                <div class="detail-card"><span>Ödül</span><strong>{{ trackingItem.rewardText }}</strong></div>
              </div>
              <a [routerLink]="['/tracking', trackingItem.id]" class="row-link">Düzenle</a>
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
      .tracking-list { display: grid; gap: 16px; }
      .tracking-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 22px; display: grid; gap: 14px; box-shadow: var(--shadow-card); }
      .card-top-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
      .card-type { color: var(--primary); font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h3 { margin: 0; color: var(--navy); font-size: 22px; line-height: 1.25; }
      .tracking-card p { color: var(--text-muted); }
      .status-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 76px; padding: 8px 10px; border-radius: 999px; font-style: normal; font-size: 12px; font-weight: 800; }
      .status-pill.warning { background: var(--primary-soft); color: var(--primary); }
      .status-pill.info { background: var(--navy-soft); color: var(--navy); }
      .detail-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
      .row-link { color: var(--primary); font-weight: 800; justify-self: flex-start; }
      .detail-card { background: var(--surface-alt); border-radius: 16px; padding: 16px; display: grid; gap: 6px; }
      .detail-card span { color: var(--text-muted); font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .detail-card strong { color: var(--navy); font-size: 14px; line-height: 1.4; }
      .empty-state { padding: 28px 20px; color: var(--text-muted); font-weight: 700; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); }
    `,
  ],
})
export class TrackingPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly tracking = this.adminData.tracking;
  protected readonly activeCount = this.adminData.activeTrackingCount;
  protected readonly nearCompleteCount = this.adminData.nearCompleteTrackingCount;

  protected readonly searchTerm = signal('');
  protected readonly activeFilter = signal<'all' | 'active' | 'near-complete' | 'completed' | 'progressive'>('all');

  protected readonly filteredTracking = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.tracking().filter((trackingItem) => {
      const matchesQuery =
        !query ||
        trackingItem.title.toLowerCase().includes(query) ||
        trackingItem.bankName.toLowerCase().includes(query) ||
        trackingItem.status.toLowerCase().includes(query);

      const matchesFilter =
        this.activeFilter() === 'all' ||
        (this.activeFilter() === 'progressive' && trackingItem.progressText.includes('/')) ||
        trackingItem.status === this.activeFilter();

      return matchesQuery && matchesFilter;
    });
  });

  protected readonly topBank = computed(() => this.filteredTracking()[0]?.bankName ?? '-');

  protected onSearch(value: string) {
    this.searchTerm.set(value);
  }

  protected setFilter(filter: 'all' | 'active' | 'near-complete' | 'completed' | 'progressive') {
    this.activeFilter.set(filter);
  }

  protected cardLabel(status: string) {
    if (status === 'near-complete') return 'NEAR COMPLETE';
    if (status === 'completed') return 'COMPLETED';
    return 'ACTIVE';
  }
}
