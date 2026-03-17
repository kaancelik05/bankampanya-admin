import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminPanelHeaderComponent } from '../../shared/ui/admin-panel-header.component';
import { AdminStatCardComponent } from '../../shared/ui/admin-stat-card.component';

@Component({
  selector: 'app-assistant-content-page',
  standalone: true,
  imports: [RouterLink, AdminStatCardComponent, AdminPanelHeaderComponent],
  template: `
    <section class="page">
      <div class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">AI İçerikleri</div>
          <h2>Hazır prompt ve öneri kartlarını karar destek mantığıyla yönet.</h2>
          <p>Mobil AI Asistan yüzeyinde görünen prompt önerilerini, özet metinlerini ve aksiyon kartı yapılarını admin panelinden düzenle.</p>
        </div>
        <div class="hero-side">
          <app-admin-stat-card label="Hazır Prompt" [value]="promptCount()" [accent]="true"></app-admin-stat-card>
          <app-admin-stat-card label="Aksiyon Kartı" [value]="actionCardCount()" meta="Karar destek yüzeyi"></app-admin-stat-card>
        </div>
      </div>

      <div class="content-grid">
        <section class="panel">
          <app-admin-panel-header eyebrow="Prompt Önerileri" title="Hızlı başlangıç içerikleri" actionLabel="Yeni Prompt"></app-admin-panel-header>
          <div class="prompt-list">
            @for (prompt of prompts(); track prompt.id) {
              <a [routerLink]="['/assistant-content', prompt.id]" class="prompt-card"><strong>{{ prompt.text }}</strong><span>{{ prompt.tone }}</span></a>
            }
          </div>
        </section>

        <section class="panel">
          <app-admin-panel-header eyebrow="Aksiyon Kurgusu" title="Öneri kartları" [compact]="true"></app-admin-panel-header>
          <div class="action-list">
            <div class="action-item"><span>Kampanya yönlendirme</span><strong>5</strong></div>
            <div class="action-item"><span>Tracking yönlendirme</span><strong>2</strong></div>
            <div class="action-item"><span>Kredi yönlendirme</span><strong>1</strong></div>
          </div>
        </section>
      </div>
    </section>
  `,
  styles: [
    `
      .page { display: grid; gap: 20px; }
      .hero-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); border-radius: var(--radius-xl); padding: 28px; display: grid; grid-template-columns: 1.4fr .8fr; gap: 20px; color: white; }
      .eyebrow,.panel-eyebrow { color: #ffb06a; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h2 { margin: 0 0 10px; font-size: 32px; line-height: 1.15; }
      h3 { margin: 0; color: var(--navy); font-size: 22px; }
      p { margin: 0; color: #d6e3f5; line-height: 1.6; }
      .hero-side { display: grid; gap: 12px; }
      .hero-stat { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); border-radius: 18px; padding: 18px; display: grid; gap: 6px; }
      .hero-stat.accent { background: rgba(255,176,106,0.16); }
      .hero-stat strong { font-size: 28px; }
      .hero-stat span { color: #d6e3f5; font-weight: 700; }
      .content-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 16px; }
      .panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 20px; box-shadow: var(--shadow-card); }
      .panel-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 18px; }
      .panel-head.compact { margin-bottom: 16px; }
      .panel-head button { border: 1px solid var(--border); background: var(--surface-alt); color: var(--navy); border-radius: 14px; padding: 10px 14px; font-weight: 700; }
      .prompt-list { display: grid; gap: 12px; }
      .prompt-card { background: var(--surface-alt); border-radius: 18px; padding: 18px; display: grid; gap: 8px; }
      .prompt-card strong { color: var(--navy); font-size: 16px; line-height: 1.45; }
      .prompt-card span { color: var(--text-muted); font-size: 13px; font-weight: 700; }
      .action-list { display: grid; gap: 12px; }
      .action-item { display: flex; justify-content: space-between; gap: 12px; color: var(--navy); font-weight: 700; }
      .action-item span { color: var(--text-muted); }
    `,
  ],
})
export class AssistantContentPageComponent {
  private readonly adminData = inject(AdminDataService);

  protected readonly prompts = this.adminData.assistantPrompts;
  protected readonly promptCount = computed(() => this.prompts().length);
  protected readonly actionCardCount = computed(() => 8);
}
