import { Component, computed, inject } from '@angular/core';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminPanelHeaderComponent } from '../../shared/ui/admin-panel-header.component';
import { AdminStatCardComponent } from '../../shared/ui/admin-stat-card.component';
import { AdminStatusPillComponent } from '../../shared/ui/admin-status-pill.component';
import { AdminTableShellComponent } from '../../shared/ui/admin-table-shell.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [AdminStatCardComponent, AdminStatusPillComponent, AdminPanelHeaderComponent, AdminTableShellComponent],
  template: `
    <section class="page">
      <div class="hero">
        <div class="hero-copy">
          <div class="eyebrow">Dashboard</div>
          <h2>Bankampanya operasyonlarını tek bakışta izle.</h2>
          <p>Yayındaki kampanyalar, kredi teklifleri, takip yapıları ve bildirim akışını yönetmek için en kritik sinyalleri öne çıkarıyoruz.</p>
        </div>
        <div class="hero-side">
          <div class="hero-stat accent">
            <strong>{{ liveCampaignCount() }}</strong>
            <span>Aktif Kampanya</span>
          </div>
          <div class="hero-stat">
            <strong>{{ totalDraftCount() }}</strong>
            <span>Taslak İçerik</span>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <app-admin-stat-card label="Progressive Kampanya" [value]="progressiveCampaignCount()" meta="Takip ekranında öne çıkan yapı"></app-admin-stat-card>
        <app-admin-stat-card label="Kredi Teklifi" [value]="creditCount()" meta="Kredi ve nakit avans teklifi"></app-admin-stat-card>
        <app-admin-stat-card label="Bekleyen Bildirim" [value]="draftNotificationCount()" meta="Yayın veya onay bekleyen içerik"></app-admin-stat-card>
        <app-admin-stat-card label="Aktif Tracking" [value]="trackingCount()" meta="Progressive ve takip akışı"></app-admin-stat-card>
      </div>

      <div class="content-grid">
        <section class="panel wide">
          <app-admin-panel-header eyebrow="Yayın Akışı" title="Son güncellenen kampanyalar" actionLabel="Detaya Git"></app-admin-panel-header>
          <app-admin-table-shell [headers]="dashboardTableHeaders" columns="2.2fr 1fr 1fr .9fr">
            @for (campaign of campaigns(); track campaign.id) {
              <div class="table-row">
                <span>{{ campaign.title }}</span>
                <span>{{ campaign.bankName }}</span>
                <span>
                  <app-admin-status-pill [label]="campaign.status === 'live' ? 'Yayında' : 'Taslak'" [tone]="campaign.status === 'live' ? 'success' : 'warning'"></app-admin-status-pill>
                </span>
                <span>{{ campaign.validDateRange }}</span>
              </div>
            }
          </app-admin-table-shell>
        </section>

        <section class="panel">
          <app-admin-panel-header eyebrow="Hızlı Durum" title="İçerik sağlığı" [compact]="true"></app-admin-panel-header>
          <div class="health-list">
            <div class="health-item"><span>Draft kampanyalar</span><strong>{{ draftCampaignCount() }}</strong></div>
            <div class="health-item"><span>Draft kredi teklifleri</span><strong>{{ draftCreditCount() }}</strong></div>
            <div class="health-item"><span>Draft bildirimler</span><strong>{{ draftNotificationCount() }}</strong></div>
          </div>
        </section>
      </div>

      <div class="content-grid">
        <section class="panel">
          <app-admin-panel-header eyebrow="Admin Notu" title="Bugünün önceliği" [compact]="true"></app-admin-panel-header>
          <p class="panel-text">Son gün kampanyalarının tarih ve görünürlük kontrolleri yapılmalı. Özellikle Keşfet ve Senin İçin ekranlarında öne çıkan içerikler için reward ve deadline alanları tutarlı olmalı.</p>
        </section>

        <section class="panel">
          <app-admin-panel-header eyebrow="İçerik Dağılımı" title="Kategori ağırlığı" [compact]="true"></app-admin-panel-header>
          <div class="distribution-list">
            @for (campaign of campaigns(); track campaign.id) {
              <div class="distribution-item">
                <span>{{ campaign.category }}</span>
                <div class="bar"><i [style.width]="campaign.isProgressive ? '78%' : '54%'"></i></div>
              </div>
            }
          </div>
        </section>
      </div>
    </section>
  `,
  styles: [
    `
      .page { display: grid; gap: 20px; }
      .hero { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); color: white; border-radius: var(--radius-xl); padding: 28px; display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .7fr); gap: 20px; }
      .eyebrow,.panel-eyebrow { color: #ffb06a; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h2 { margin: 0 0 10px; font-size: 34px; line-height: 1.15; }
      h3 { margin: 0; color: var(--navy); font-size: 22px; }
      .hero p { margin: 0; color: #d6e3f5; line-height: 1.6; }
      .hero-side { display: grid; gap: 12px; }
      .hero-stat { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); border-radius: 18px; padding: 18px; display: grid; gap: 6px; }
      .hero-stat.accent { background: rgba(255, 176, 106, 0.16); }
      .hero-stat strong { font-size: 28px; }
      .hero-stat span { color: #d6e3f5; font-weight: 700; }
      .stats-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
      .stat-card,.panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 20px; box-shadow: var(--shadow-card); }
      .stat-card { display: grid; gap: 8px; }
      .stat-label { color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .stat-card strong { font-size: 28px; color: var(--navy); }
      .stat-card span { color: var(--text-muted); font-weight: 700; }
      .content-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(260px, .7fr); gap: 16px; align-items: start; }
      .panel.wide { min-width: 0; }
      .panel-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 18px; }
      .panel-head.compact { margin-bottom: 16px; }
      .panel-head button { border: 1px solid var(--border); background: var(--surface-alt); color: var(--navy); border-radius: 14px; padding: 10px 14px; font-weight: 700; }
      .table-like { display: grid; }
      .table-row { display: grid; grid-template-columns: 2.2fr 1fr 1fr .9fr; gap: 12px; padding: 14px 0; align-items: center; border-top: 1px solid var(--border); }
      .table-row.head { border-top: 0; color: var(--text-muted); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; padding-top: 0; }
      .health-list,.distribution-list { display: grid; gap: 14px; }
      .health-item { display: flex; justify-content: space-between; gap: 12px; color: var(--navy); font-weight: 700; }
      .health-item span { color: var(--text-muted); font-weight: 700; }
      .panel-text { margin: 0; color: var(--text-muted); line-height: 1.7; }
      .distribution-item { display: grid; gap: 8px; }
      .distribution-item span { color: var(--navy); font-weight: 700; }
      .bar { height: 10px; border-radius: 999px; background: var(--surface-alt); overflow: hidden; }
      .bar i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, var(--primary) 0%, #ff9a42 100%); }

      @media (max-width: 960px) {
        h2 {
          font-size: 28px;
        }

        .hero,
        .content-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 640px) {
        h2 {
          font-size: 24px;
        }

        .hero,
        .panel {
          padding: 22px;
        }
      }
    `,
  ],
})
export class DashboardPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly campaigns = this.adminData.campaigns;
  protected readonly liveCampaignCount = this.adminData.liveCampaignCount;
  protected readonly draftCampaignCount = this.adminData.draftCampaignCount;
  protected readonly progressiveCampaignCount = this.adminData.progressiveCampaignCount;
  protected readonly draftCreditCount = this.adminData.draftCreditCount;
  protected readonly draftNotificationCount = this.adminData.draftNotificationCount;
  protected readonly trackingCount = this.adminData.activeTrackingCount;
  protected readonly creditCount = computed(() => this.adminData.credits().length);
  protected readonly dashboardTableHeaders = ['Kampanya', 'Banka', 'Durum', 'Tarih'];

  protected readonly totalDraftCount = computed(
    () => this.draftCampaignCount() + this.draftCreditCount() + this.draftNotificationCount(),
  );
}
