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
  selector: 'app-campaigns-page',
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
          <div class="eyebrow">Kampanya Yönetimi</div>
          <h2>Mobil uygulamada yayınlanacak kampanyaları tek panelden yönet.</h2>
          <p>Durum, banka, kategori ve ödül tipine göre kampanyaları filtrele; yayındaki içerikleri düzenle; taslakları mobil önizleme mantığıyla hazırla.</p>
        </div>
        <div class="hero-stats">
          <div class="stat-box"><strong>{{ liveCount() }}</strong><span>Yayında</span></div>
          <div class="stat-box"><strong>{{ progressiveCount() }}</strong><span>Progressive</span></div>
          <div class="stat-box accent"><strong>{{ draftCount() }}</strong><span>Taslak</span></div>
        </div>
      </div>

      <app-admin-toolbar>
        <div toolbar-left>
          <app-admin-search-field [value]="searchTerm()" (valueChange)="onSearch($event)" placeholder="Başlık, banka veya kategori ara"></app-admin-search-field>
          <div class="filters-row">
            <app-admin-filter-chip label="Tümü" [active]="activeFilter() === 'all'" (chipClick)="setFilter('all')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Yayında" [active]="activeFilter() === 'live'" (chipClick)="setFilter('live')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Taslak" [active]="activeFilter() === 'draft'" (chipClick)="setFilter('draft')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Progressive" [active]="activeFilter() === 'progressive'" (chipClick)="setFilter('progressive')"></app-admin-filter-chip>
            <app-admin-filter-chip label="Cashback" [active]="activeFilter() === 'cashback'" (chipClick)="setFilter('cashback')"></app-admin-filter-chip>
          </div>
        </div>
        <div toolbar-right>
          <button class="ghost-btn">Dışa Aktar</button>
          <a routerLink="/campaigns/new" class="primary-link">Yeni Kampanya</a>
        </div>
      </app-admin-toolbar>

      <div class="summary-grid">
        <app-admin-stat-card label="En aktif banka" [value]="topBank()" [meta]="filteredCampaigns().length + ' filtrelenmiş kampanya içinde'"></app-admin-stat-card>
        <app-admin-stat-card label="En güçlü kategori" [value]="topCategory()" meta="Yüksek görünürlükte öne çıkıyor"></app-admin-stat-card>
        <app-admin-stat-card label="Editoryal not" value="Son gün kampanyaları Keşfet ve Senin İçin ekranlarında öne çıkıyor." meta="Yayın öncesi tarih kontrolü önerilir" [accent]="true"></app-admin-stat-card>
      </div>

      <app-admin-table-shell [headers]="campaignTableHeaders" columns="2.6fr 1fr 1fr .8fr .9fr .8fr .8fr">
        @if (filteredCampaigns().length === 0) {
          <app-admin-empty-state message="Seçilen filtrelerle eşleşen kampanya bulunamadı."></app-admin-empty-state>
        } @else {
          @for (campaign of filteredCampaigns(); track campaign.id) {
            <div class="table-row">
              <div class="campaign-col">
                <strong>{{ campaign.title }}</strong>
                <small>{{ campaign.shortDescription }}</small>
              </div>
              <span>{{ campaign.bankName }}</span>
              <span>{{ campaign.category }}</span>
              <span>{{ campaign.rewardText }}</span>
              <span>
                <app-admin-status-pill [label]="campaign.isProgressive ? 'Progressive' : 'Standart'" [tone]="campaign.isProgressive ? 'success' : 'neutral'"></app-admin-status-pill>
              </span>
              <span>
                <app-admin-status-pill [label]="campaign.status === 'live' ? 'Yayında' : 'Taslak'" [tone]="campaign.status === 'live' ? 'success' : 'warning'"></app-admin-status-pill>
              </span>
              <a [routerLink]="['/campaigns', campaign.id]" class="row-link">Düzenle</a>
            </div>
          }
        }
      </app-admin-table-shell>
    </section>
  `,
  styles: [
    `
      .page { display: grid; gap: 20px; }
      .hero-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); border-radius: var(--radius-xl); padding: 28px; display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(220px, .8fr); gap: 20px; color: white; }
      .eyebrow { color: #ffb06a; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h2 { margin: 0 0 10px; font-size: 32px; line-height: 1.15; }
      p { margin: 0; color: #d6e3f5; line-height: 1.6; }
      .hero-stats { display: grid; gap: 12px; }
      .stat-box { background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 18px; padding: 18px; display: grid; gap: 6px; }
      .stat-box.accent { background: rgba(255, 176, 106, 0.14); }
      .stat-box strong { font-size: 28px; }
      .stat-box span { color: #d6e3f5; font-weight: 700; }
      .toolbar-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); box-shadow: var(--shadow-card); padding: 20px; display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; }
      .toolbar-left { display: grid; gap: 14px; flex: 1; min-width: 0; }
      .search-field { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 16px; background: var(--surface-alt); }
      .search-field span { color: var(--primary); font-weight: 900; }
      .search-field input { border: none; outline: none; background: transparent; width: 100%; color: var(--navy); }
      .filters-row { display: flex; gap: 10px; flex-wrap: wrap; }
      .filter-chip { border: 1px solid var(--border); background: var(--surface); color: var(--navy); border-radius: 999px; padding: 10px 14px; font-weight: 700; cursor: pointer; }
      .filter-chip.active { background: var(--primary); border-color: var(--primary); color: white; }
      .toolbar-right { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
      .ghost-btn,.primary-link { padding: 12px 16px; border-radius: 14px; font-weight: 700; min-height: 48px; display: inline-flex; align-items: center; justify-content: center; }
      .ghost-btn { border: 1px solid var(--border); background: var(--surface); color: var(--navy); }
      .primary-link { background: var(--primary); color: white; }
      .summary-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
      .summary-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 20px; box-shadow: var(--shadow-card); display: grid; gap: 8px; }
      .summary-label { color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .summary-value { color: var(--navy); font-size: 22px; font-weight: 900; line-height: 1.3; }
      .summary-meta { color: var(--text-muted); font-weight: 700; }
      .table-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; box-shadow: var(--shadow-card); }
      .table-row { display: grid; grid-template-columns: 2.6fr 1fr 1fr .8fr .9fr .8fr .8fr; gap: 12px; padding: 18px 20px; align-items: center; }
      .table-head { color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; background: var(--surface-alt); }
      .table-row:not(.table-head) { border-top: 1px solid var(--border); color: var(--navy); font-weight: 600; }
      .campaign-col { display: grid; gap: 6px; min-width: 0; }
      .campaign-col strong { font-size: 15px; }
      .campaign-col small { color: var(--text-muted); font-size: 12px; line-height: 1.5; }
      .row-link { color: var(--primary); font-weight: 800; }
      .empty-state { padding: 28px 20px; color: var(--text-muted); font-weight: 700; }

      @media (max-width: 960px) {
        h2 {
          font-size: 28px;
        }

        .toolbar-card {
          flex-direction: column;
        }

        .toolbar-right {
          width: 100%;
          justify-content: stretch;
        }

        .toolbar-right > * {
          flex: 1;
        }
      }

      @media (max-width: 640px) {
        h2 {
          font-size: 24px;
        }

        .hero-card {
          padding: 22px;
        }

        .toolbar-card {
          padding: 16px;
        }

        .toolbar-right {
          display: grid;
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class CampaignsPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly campaigns = this.adminData.campaigns;
  protected readonly liveCount = this.adminData.liveCampaignCount;
  protected readonly draftCount = this.adminData.draftCampaignCount;
  protected readonly progressiveCount = this.adminData.progressiveCampaignCount;

  protected readonly searchTerm = signal('');
  protected readonly activeFilter = signal<'all' | 'live' | 'draft' | 'progressive' | 'cashback'>('all');

  protected readonly filteredCampaigns = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    return this.campaigns().filter((campaign) => {
      const matchesQuery =
        !query ||
        campaign.title.toLowerCase().includes(query) ||
        campaign.bankName.toLowerCase().includes(query) ||
        campaign.category.toLowerCase().includes(query);

      const matchesFilter =
        this.activeFilter() === 'all' ||
        (this.activeFilter() === 'live' && campaign.status === 'live') ||
        (this.activeFilter() === 'draft' && campaign.status === 'draft') ||
        (this.activeFilter() === 'progressive' && campaign.isProgressive) ||
        (this.activeFilter() === 'cashback' && campaign.rewardType === 'cashback');

      return matchesQuery && matchesFilter;
    });
  });

  protected readonly topBank = computed(() => this.filteredCampaigns()[0]?.bankName ?? '-');
  protected readonly topCategory = computed(() => this.filteredCampaigns()[0]?.category ?? '-');
  protected readonly campaignTableHeaders = ['Kampanya', 'Banka', 'Kategori', 'Ödül', 'Tip', 'Durum', 'İşlem'];

  protected onSearch(value: string) {
    this.searchTerm.set(value);
  }

  protected setFilter(filter: 'all' | 'live' | 'draft' | 'progressive' | 'cashback') {
    this.activeFilter.set(filter);
  }
}
