import { UpperCasePipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminNotificationType, AdminNotificationUpsertPayload } from '../../core/models/admin.models';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminFormPageHeaderComponent } from '../../shared/ui/admin-form-page-header.component';
import { AdminFormStatusBannerComponent } from '../../shared/ui/admin-form-status-banner.component';

@Component({
  selector: 'app-notification-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, UpperCasePipe, AdminFormPageHeaderComponent, AdminFormStatusBannerComponent],
  template: `
    <section class="page">
      <app-admin-form-page-header
        eyebrow="Bildirim Formu"
        [title]="isEditMode() ? 'Bildirim içeriğini düzenle' : 'Yeni bildirim oluştur'"
        [description]="isEditMode() ? 'Seçili bildirimin başlık, CTA ve hedef route alanlarını bu formdan güncelle.' : 'Kampanya, takip, kredi ve asistan akışları için yeni bildirim oluştur.'"
      >
        <button header-actions type="button" class="ghost-btn" (click)="saveDraft()" [disabled]="isSubmitting()">
          {{ isEditMode() ? 'Taslağa Al' : 'Taslak Kaydet' }}
        </button>
        <button header-actions type="button" class="primary-btn" (click)="publishNotification()" [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Kaydediliyor...' : isEditMode() ? 'Bildirimi Güncelle' : 'Bildirimi Yayına Hazırla' }}
        </button>
      </app-admin-form-page-header>

      <app-admin-form-status-banner
        [state]="submitState()"
        [successMessage]="isEditMode() ? 'Bildirim güncellendi.' : 'Yeni bildirim oluşturuldu.'"
        errorMessage="Bildirim kaydedilemedi. Lütfen alanları kontrol et."
      />

      <div class="layout-grid">
        <form class="form-card" [formGroup]="notificationForm" (ngSubmit)="publishNotification()">
          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Temel Bilgiler</div>
                <h3>Bildirim kimliği</h3>
              </div>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Bildirim Tipi</span>
                <select formControlName="type">
                  <option value="campaign">Campaign</option>
                  <option value="tracking">Tracking</option>
                  <option value="credit">Credit</option>
                  <option value="assistant">Assistant</option>
                </select>
              </label>
              <label>
                <span>Durum</span>
                <select formControlName="status">
                  <option value="live">Yayında</option>
                  <option value="draft">Taslak</option>
                  <option value="archived">Arşiv</option>
                </select>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Mesaj İçeriği</div>
                <h3>Kullanıcıya görünen içerik alanları</h3>
              </div>
            </div>

            <div class="section-grid">
              <label>
                <span>Başlık</span>
                <input formControlName="title" placeholder="Örn: Online alışveriş kampanyasında son günler" />
              </label>
              <label>
                <span>Mesaj Gövdesi</span>
                <textarea formControlName="body" placeholder="Push veya uygulama içi bildirimde görünecek ana mesaj"></textarea>
              </label>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>CTA Metni</span>
                <input formControlName="ctaLabel" placeholder="Örn: Kampanyayı Gör" />
              </label>
              <label>
                <span>Ton</span>
                <select formControlName="tone">
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="info">Info</option>
                  <option value="danger">Danger</option>
                </select>
              </label>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Hedef Route</span>
                <input formControlName="route" placeholder="Örn: /campaigns/cmp-2" />
              </label>
            </div>
          </section>
        </form>

        <div class="side-panel">
          <div class="preview-card">
            <div class="eyebrow">Mobil Önizleme</div>
            <div class="notification-preview-card">
              <div class="preview-type">{{ preview().type | uppercase }}</div>
              <h3>{{ preview().title }}</h3>
              <p>{{ preview().body }}</p>
              <div class="preview-footer">
                <span class="preview-cta">{{ preview().ctaLabel }}</span>
                <span class="preview-route">{{ preview().tone | uppercase }} • {{ preview().route }}</span>
              </div>
            </div>
          </div>

          <div class="helper-card">
            <div class="helper-title">Form Sağlığı</div>
            <ul>
              <li [class.ok]="notificationForm.controls.title.valid">Başlık alanı doldurulmuş olmalı.</li>
              <li [class.ok]="notificationForm.controls.body.valid">Mesaj gövdesi yeterince açıklayıcı olmalı.</li>
              <li [class.ok]="notificationForm.controls.ctaLabel.valid">CTA metni aksiyon odaklı olmalı.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .page { display: grid; gap: 20px; }
      .page-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
      .page-header > div:first-child { max-width: 680px; }
      .eyebrow, .section-eyebrow { color: var(--primary); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
      h2 { margin: 0 0 8px; color: var(--navy); font-size: 30px; line-height: 1.12; }
      p { margin: 0; color: var(--text-muted); line-height: 1.6; }
      .header-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
      .ghost-btn, .primary-btn { padding: 12px 16px; border-radius: 14px; font-weight: 700; cursor: pointer; min-height: 48px; }
      .ghost-btn { border: 1px solid var(--border); background: var(--surface); color: var(--navy); }
      .primary-btn { border: none; background: var(--primary); color: white; }
      .ghost-btn:disabled, .primary-btn:disabled { opacity: .7; cursor: wait; }
      .submit-banner { padding: 14px 16px; border-radius: 16px; font-weight: 700; border: 1px solid var(--border); }
      .submit-banner.success { background: #ecfdf3; color: #166534; border-color: #b7ebc6; }
      .submit-banner.error { background: #fff5f5; color: #b42318; border-color: #f3c0c0; }
      .layout-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, .8fr); gap: 20px; align-items: start; }
      .form-card, .preview-card, .helper-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-card); }
      .form-card { display: grid; gap: 20px; }
      .form-section { display: grid; gap: 16px; padding-bottom: 4px; border-bottom: 1px solid var(--border); }
      .form-section:last-child { border-bottom: none; padding-bottom: 0; }
      .section-head h3 { margin: 0; color: var(--navy); font-size: 20px; }
      .side-panel { display: grid; gap: 16px; position: sticky; top: 20px; }
      .section-grid { display: grid; gap: 14px; }
      .two-col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      label { display: grid; gap: 8px; }
      label span { color: var(--navy); font-weight: 700; font-size: 13px; }
      input, textarea, select { width: 100%; padding: 14px 16px; border: 1px solid var(--border); border-radius: 14px; font: inherit; background: var(--surface); color: var(--navy); }
      textarea { min-height: 140px; resize: vertical; }
      .notification-preview-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); color: white; border-radius: 24px; padding: 24px; display: grid; gap: 12px; }
      .preview-type { color: #ffb06a; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; }
      .notification-preview-card h3 { margin: 0; font-size: 24px; line-height: 1.25; color: white; }
      .notification-preview-card p { color: #d6e3f5; }
      .preview-footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 4px; flex-wrap: wrap; }
      .preview-cta { color: #8ff0a4; font-weight: 900; }
      .preview-route { color: #d6e3f5; font-weight: 700; }
      .helper-title { color: var(--navy); font-weight: 900; margin-bottom: 12px; }
      ul { margin: 0; padding-left: 18px; color: var(--text-muted); display: grid; gap: 10px; }
      li.ok { color: var(--success); font-weight: 700; }

      @media (max-width: 960px) {
        .page-header { flex-direction: column; }
        .header-actions { width: 100%; justify-content: stretch; }
        .header-actions button { flex: 1; }
        .layout-grid { grid-template-columns: 1fr; }
        .side-panel { position: static; }
      }

      @media (max-width: 640px) {
        h2 { font-size: 24px; }
        .form-card, .preview-card, .helper-card { padding: 20px; }
        .two-col { grid-template-columns: 1fr; }
        .header-actions { display: grid; grid-template-columns: 1fr; }
        .header-actions button { width: 100%; }
      }
    `,
  ],
})
export class NotificationFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly adminData = inject(AdminDataService);

  private readonly notificationId = computed(() => this.route.snapshot.paramMap.get('id'));
  private readonly currentNotification = computed(() => {
    const id = this.notificationId();
    return id ? this.adminData.getNotificationById(id)() : null;
  });

  protected readonly isEditMode = computed(() => this.notificationId() !== 'new' && !!this.notificationId());
  protected readonly submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly isSubmitting = computed(() => this.submitState() === 'submitting');

  protected readonly notificationForm = this.fb.nonNullable.group({
    type: ['tracking', [Validators.required]],
    title: ['Akaryakıt kampanyanı tamamlamana 2 adım kaldı', [Validators.required, Validators.minLength(8)]],
    body: ['Takipteki kampanyada son iki işlemini tamamlayarak 500 TL ödüle ulaşabilirsin.', [Validators.required, Validators.minLength(12)]],
    ctaLabel: ['Takibi Aç', [Validators.required]],
    route: ['/tracking/cmp-1', [Validators.required]],
    tone: ['warning', [Validators.required]],
    status: ['live', [Validators.required]],
  });

  protected readonly preview = computed(() => this.notificationForm.getRawValue());
  protected readonly submitMessage = computed(() => {
    switch (this.submitState()) {
      case 'success':
        return this.isEditMode() ? 'Bildirim güncellendi.' : 'Yeni bildirim oluşturuldu.';
      case 'error':
        return 'Bildirim kaydedilemedi. Lütfen alanları kontrol et.';
      default:
        return '';
    }
  });

  constructor() {
    effect(() => {
      const notification = this.currentNotification();
      if (!notification) {
        return;
      }

      this.notificationForm.patchValue(
        {
          type: notification.type,
          title: notification.title,
          body: notification.body,
          ctaLabel: notification.ctaLabel,
          route: notification.route,
          tone: notification.tone,
          status: notification.status,
        },
        { emitEvent: false },
      );
    });
  }

  protected saveDraft() {
    this.submit('draft');
  }

  protected publishNotification() {
    this.submit('live');
  }

  private submit(status: 'draft' | 'live') {
    if (this.notificationForm.invalid) {
      this.notificationForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.submitState.set('submitting');

    const raw = this.notificationForm.getRawValue();
    const payload: AdminNotificationUpsertPayload = {
      type: raw.type as AdminNotificationType,
      title: raw.title,
      body: raw.body,
      ctaLabel: raw.ctaLabel,
      route: raw.route,
      tone: raw.tone as AdminNotificationUpsertPayload['tone'],
      status,
    };

    if (this.isEditMode() && this.notificationId()) {
      void this.adminData.updateNotification(this.notificationId()!, payload);
    } else {
      void this.adminData.createNotification(payload);
    }

    this.notificationForm.patchValue({ status }, { emitEvent: false });
    this.submitState.set('success');

    setTimeout(() => {
      void this.router.navigate(['/notifications']);
    }, 500);
  }
}
