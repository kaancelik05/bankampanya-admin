import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminTrackingStatus, AdminTrackingUpsertPayload } from '../../core/models/admin.models';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminFormPageHeaderComponent } from '../../shared/ui/admin-form-page-header.component';
import { AdminFormStatusBannerComponent } from '../../shared/ui/admin-form-status-banner.component';

@Component({
  selector: 'app-tracking-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, AdminFormPageHeaderComponent, AdminFormStatusBannerComponent],
  template: `
    <section class="page">
      <app-admin-form-page-header
        eyebrow="Tracking Formu"
        [title]="isEditMode() ? 'Tracking yapısını düzenle' : 'Yeni tracking yapısı oluştur'"
        [description]="isEditMode() ? 'Seçili progressive takip kurgusunun kural, aksiyon ve ödül alanlarını güncelle.' : 'Mobil takip ekranında kullanılacak yeni tracking yapısını tek formdan tanımla.'"
      >
        <button header-actions type="button" class="ghost-btn" (click)="saveDraft()" [disabled]="isSubmitting()">Taslak Kaydet</button>
        <button header-actions type="button" class="primary-btn" (click)="publishTracking()" [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Kaydediliyor...' : isEditMode() ? 'Tracking Yapısını Güncelle' : 'Tracking Yapısını Oluştur' }}
        </button>
      </app-admin-form-page-header>

      <app-admin-form-status-banner
        [state]="submitState()"
        [successMessage]="isEditMode() ? 'Tracking yapısı güncellendi.' : 'Yeni tracking yapısı oluşturuldu.'"
        errorMessage="Tracking yapısı kaydedilemedi. Lütfen alanları kontrol et."
      />

      <div class="layout-grid">
        <form class="form-card" [formGroup]="trackingForm" (ngSubmit)="publishTracking()">
          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Temel Bilgiler</div>
                <h3>Tracking kimliği</h3>
              </div>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Campaign ID</span>
                <input formControlName="campaignId" placeholder="Örn: cmp-1" />
              </label>
              <label>
                <span>Banka Adı</span>
                <input formControlName="bankName" placeholder="Örn: Akbank" />
              </label>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Tracking Durumu</span>
                <select formControlName="status">
                  <option value="active">Active</option>
                  <option value="near-complete">Near Complete</option>
                  <option value="completed">Completed</option>
                </select>
              </label>
              <label>
                <span>İlerleme Metni</span>
                <input formControlName="progressText" placeholder="Örn: 2 / 4" />
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Kampanya Kurgusu</div>
                <h3>Kullanıcıya görünen tracking alanları</h3>
              </div>
            </div>

            <div class="section-grid">
              <label>
                <span>Başlık</span>
                <input formControlName="title" placeholder="Örn: Akaryakıt Harcamana 500 TL Nakit İade" />
              </label>
              <label>
                <span>Açıklama</span>
                <textarea formControlName="description" placeholder="Tracking kartında görünecek kısa açıklama"></textarea>
              </label>
            </div>

            <div class="section-grid three-col">
              <label>
                <span>Requirement</span>
                <input formControlName="requirementText" placeholder="Örn: Her işlem min. 750 TL" />
              </label>
              <label>
                <span>Next Action</span>
                <input formControlName="nextActionText" placeholder="Örn: 2 farklı gün daha alışveriş" />
              </label>
              <label>
                <span>Ödül</span>
                <input formControlName="rewardText" placeholder="Örn: 500 TL" />
              </label>
            </div>
          </section>
        </form>

        <div class="side-panel">
          <div class="preview-card">
            <div class="eyebrow">Mobil Önizleme</div>
            <div class="tracking-preview-card">
              <div class="preview-status">{{ preview().status }}</div>
              <h3>{{ preview().title }}</h3>
              <p>{{ preview().description }}</p>
              <div class="preview-grid">
                <div><span>Progress</span><strong>{{ preview().progressText }}</strong></div>
                <div><span>Requirement</span><strong>{{ preview().requirementText }}</strong></div>
                <div><span>Next Action</span><strong>{{ preview().nextActionText }}</strong></div>
                <div><span>Ödül</span><strong>{{ preview().rewardText }}</strong></div>
              </div>
            </div>
          </div>

          <div class="helper-card">
            <div class="helper-title">Form Sağlığı</div>
            <ul>
              <li [class.ok]="trackingForm.controls.title.valid">Başlık alanı doldurulmuş olmalı.</li>
              <li [class.ok]="trackingForm.controls.description.valid">Açıklama alanı yeterince açık olmalı.</li>
              <li [class.ok]="trackingForm.controls.nextActionText.valid">Next action alanı yönlendirici olmalı.</li>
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
      .three-col { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      label { display: grid; gap: 8px; }
      label span { color: var(--navy); font-weight: 700; font-size: 13px; }
      input, textarea, select { width: 100%; padding: 14px 16px; border: 1px solid var(--border); border-radius: 14px; font: inherit; background: var(--surface); color: var(--navy); }
      textarea { min-height: 140px; resize: vertical; }
      .tracking-preview-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); color: white; border-radius: 24px; padding: 24px; display: grid; gap: 12px; }
      .preview-status { color: #ffb06a; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; }
      .tracking-preview-card h3 { margin: 0; font-size: 24px; line-height: 1.25; color: white; }
      .tracking-preview-card p { color: #d6e3f5; }
      .preview-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
      .preview-grid div { background: rgba(255,255,255,0.08); border-radius: 16px; padding: 14px; display: grid; gap: 6px; }
      .preview-grid span { color: #d6e3f5; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .06em; }
      .preview-grid strong { color: white; font-size: 14px; line-height: 1.4; }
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
        .two-col, .three-col, .preview-grid { grid-template-columns: 1fr; }
        .header-actions { display: grid; grid-template-columns: 1fr; }
        .header-actions button { width: 100%; }
      }
    `,
  ],
})
export class TrackingFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly adminData = inject(AdminDataService);

  private readonly trackingId = computed(() => this.route.snapshot.paramMap.get('id'));
  private readonly currentTracking = computed(() => {
    const id = this.trackingId();
    return id ? this.adminData.getTrackingById(id)() : null;
  });

  protected readonly isEditMode = computed(() => this.trackingId() !== 'new' && !!this.trackingId());
  protected readonly submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly isSubmitting = computed(() => this.submitState() === 'submitting');

  protected readonly trackingForm = this.fb.nonNullable.group({
    campaignId: ['cmp-1', [Validators.required]],
    bankName: ['Akbank', [Validators.required]],
    title: ['Akaryakıt Harcamana 500 TL Nakit İade', [Validators.required, Validators.minLength(8)]],
    description: ['4 farklı günde 750 TL ve üzeri akaryakıt alışverişi gerektiren progressive kampanya yapısı.', [Validators.required, Validators.minLength(12)]],
    progressText: ['2 / 4', [Validators.required]],
    status: ['near-complete', [Validators.required]],
    requirementText: ['Her işlem min. 750 TL', [Validators.required]],
    nextActionText: ['2 farklı gün daha alışveriş', [Validators.required]],
    rewardText: ['500 TL', [Validators.required]],
  });

  protected readonly preview = computed(() => this.trackingForm.getRawValue());

  constructor() {
    effect(() => {
      const tracking = this.currentTracking();
      if (!tracking) {
        return;
      }

      this.trackingForm.patchValue(
        {
          campaignId: tracking.campaignId,
          bankName: tracking.bankName,
          title: tracking.title,
          description: tracking.description,
          progressText: tracking.progressText,
          status: tracking.status,
          requirementText: tracking.requirementText,
          nextActionText: tracking.nextActionText,
          rewardText: tracking.rewardText,
        },
        { emitEvent: false },
      );
    });
  }

  protected saveDraft() {
    this.submit('active');
  }

  protected publishTracking() {
    this.submit(this.trackingForm.getRawValue().status as AdminTrackingStatus);
  }

  private async submit(status: AdminTrackingStatus) {
    if (this.trackingForm.invalid) {
      this.trackingForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.submitState.set('submitting');

    const raw = this.trackingForm.getRawValue();
    const payload: AdminTrackingUpsertPayload = {
      campaignId: raw.campaignId,
      bankName: raw.bankName,
      title: raw.title,
      description: raw.description,
      progressText: raw.progressText,
      status,
      requirementText: raw.requirementText,
      nextActionText: raw.nextActionText,
      rewardText: raw.rewardText,
    };

    try {
      if (this.isEditMode() && this.trackingId()) {
        await this.adminData.updateTracking(this.trackingId()!, payload);
      } else {
        await this.adminData.createTracking(payload);
      }

      this.trackingForm.patchValue({ status }, { emitEvent: false });
      this.submitState.set('success');

      setTimeout(() => {
        void this.router.navigate(['/tracking']);
      }, 500);
    } catch {
      this.submitState.set('error');
    }
  }
}
