import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminEmptyStateComponent } from '../../shared/ui/admin-empty-state.component';
import { AdminFilterChipComponent } from '../../shared/ui/admin-filter-chip.component';
import { AdminSearchFieldComponent } from '../../shared/ui/admin-search-field.component';
import { AdminStatCardComponent } from '../../shared/ui/admin-stat-card.component';
import { AdminStatusPillComponent } from '../../shared/ui/admin-status-pill.component';
import { AdminTableShellComponent } from '../../shared/ui/admin-table-shell.component';
import { AdminToolbarComponent } from '../../shared/ui/admin-toolbar.component';

@Component({
  selector: 'app-credits-page',
  standalone: true,
  imports: [
    RouterLink,
    AdminStatCardComponent,
    AdminEmptyStateComponent,
    AdminFilterChipComponent,
    AdminSearchFieldComponent,
    AdminStatusPillComponent,
    AdminTableShellComponent,
    AdminToolbarComponent,
  ],
  template: `
    <section class="page">
      <div class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">Kredi Teklifleri</div>
          <h2>Kredi ve nakit avans içeriklerini daha kontrollü bir akışta yönet.</h2>
          <p>Mobil kredi ekranında gösterilecek teklifleri tür, alt tür, oran ve tutar aralığına göre düzenle. Kullanıcıya yansıyan teklif yapısını sade ama güçlü bir panelden yönet.</p>
        </div>
        <div class="hero-side">
          <div class="hero-stat"><strong>{{ liveCount() }}</strong><span>Aktif Teklif</span></div>
          <div class="hero-stat accent"><strong>{{ draftCount() }}</strong><span>Taslak Teklif</span></div>
        </div>
      </div>

      <app-admin-toolbar>
        <div toolbar-left>
          <app-admin-search-field [value]="searchTerm()" (valueChange)="onSearch($event)" placeholder="Banka, teklif tipi veya oran ara"></app-admin-search-field>
          <div class="filters-row">
            <app-admin-filter-chip label="Tümü" [active]="activeFilter() === 'all'" (chipClick)="setFilter('all')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Kredi" [active]="activeFilter() === 'Kredi'" (chipClick)="setFilter('Kredi')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Nakit Avans" [active]="activeFilter() === 'Nakit Avans'" (chipClick)="setFilter('Nakit Avans')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Taksitli" [active]="activeFilter() === 'Taksitli Nakit Avans'" (chipClick)="setFilter('Taksitli Nakit Avans')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Taslak" [active]="activeFilter() === 'draft'" (chipClick)="setFilter('draft')"></app-admin-filter-chip>
          </div>
        </div>
        <div toolbar-right>
          <button class="ghost-btn">Karşılaştırma İndir</button>
          <a routerLink="/credits/new" class="primary-btn">Yeni Teklif</a>
        </div>
      </app-admin-toolbar>

      <div class="summary-grid">
        <app-admin-stat-card label="En aktif banka" [value]="topBank()" [meta]="filteredCredits().length + ' filtrelenmiş teklif'"></app-admin-stat-card>
        <app-admin-stat-card label="En güçlü ürün" [value]="topType()" meta="Yüksek görünürlük"></app-admin-stat-card>
        <app-admin-stat-card label="Editoryal not" value="Nakit avans tekliflerinde oran ve detay özeti mobil kartta çok kısa tutulmalı." meta="Karşılaştırma ekranı için veri tutarlılığı önemli" [accent]="true"></app-admin-stat-card>
      </div>

      <app-admin-table-shell [headers]="creditTableHeaders" columns="2.4fr 1fr .9fr .8fr 1.2fr .8fr .8fr">
        @if (filteredCredits().length === 0) {
          <app-admin-empty-state message="Seçilen filtrelerle eşleşen teklif bulunamadı."></app-admin-empty-state>
        } @else {
          @for (credit of filteredCredits(); track credit.id) {
            <div class="table-row">
              <div class="offer-col">
                <strong>{{ credit.title }}</strong>
                <small>{{ credit.detailSummary }}</small>
              </div>
              <span>{{ credit.bankName }}</span>
              <span>{{ credit.type }}</span>
              <span>{{ credit.rate }}</span>
              <span>{{ credit.amountRange }}</span>
              <span>
                <app-admin-status-pill [label]="credit.status === 'live' ? 'Yayında' : 'Taslak'" [tone]="credit.status === 'live' ? 'success' : 'warning'"></app-admin-status-pill>
              </span>
              <a [routerLink]="['/credits', credit.id]" class="row-link">Düzenle</a>
            </div>
          }
        }
      </app-admin-table-shell>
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
      .table-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; box-shadow: var(--shadow-card); }
      .table-row { display: grid; grid-template-columns: 2.4fr 1fr .9fr .8fr 1.2fr .8fr .8fr; gap: 12px; padding: 18px 20px; align-items: center; }
      .table-head { color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; background: var(--surface-alt); }
      .table-row:not(.table-head) { border-top: 1px solid var(--border); color: var(--navy); font-weight: 600; }
      .offer-col { display: grid; gap: 6px; }
      .offer-col strong { font-size: 15px; }
      .offer-col small { color: var(--text-muted); font-size: 12px; line-height: 1.5; }
      .status-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 76px; padding: 8px 10px; border-radius: 999px; font-style: normal; font-size: 12px; font-weight: 800; }
      .status-pill.live { background: #eaf9ef; color: var(--success); }
      .status-pill.draft { background: var(--primary-soft); color: var(--primary); }
      .row-link { color: var(--primary); font-weight: 800; }
      .empty-state { padding: 28px 20px; color: var(--text-muted); font-weight: 700; }
    `,
  ],
})
export class CreditsPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly credits = this.adminData.credits;
  protected readonly liveCount = this.adminData.liveCreditCount;
  protected readonly draftCount = this.adminData.draftCreditCount;

  protected readonly searchTerm = signal('');
  protected readonly activeFilter = signal<'all' | 'Kredi' | 'Nakit Avans' | 'Taksitli Nakit Avans' | 'draft'>('all');

  protected readonly filteredCredits = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.credits().filter((credit) => {
      const matchesQuery =
        !query ||
        credit.title.toLowerCase().includes(query) ||
        credit.bankName.toLowerCase().includes(query) ||
        credit.type.toLowerCase().includes(query) ||
        credit.rate.toLowerCase().includes(query);

      const matchesFilter =
        this.activeFilter() === 'all' ||
        (this.activeFilter() === 'draft' && credit.status === 'draft') ||
        credit.type === this.activeFilter();

      return matchesQuery && matchesFilter;
    });
  });

  protected readonly topBank = computed(() => this.filteredCredits()[0]?.bankName ?? '-');
  protected readonly topType = computed(() => this.filteredCredits()[0]?.type ?? '-');
  protected readonly creditTableHeaders = ['Teklif', 'Banka', 'Tür', 'Oran', 'Tutar', 'Durum', 'İşlem'];

  protected onSearch(value: string) {
    this.searchTerm.set(value);
  }

  protected setFilter(filter: 'all' | 'Kredi' | 'Nakit Avans' | 'Taksitli Nakit Avans' | 'draft') {
    this.activeFilter.set(filter);
  }
}
