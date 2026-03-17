import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminCampaignUpsertPayload, AdminRewardType } from '../../core/models/admin.models';
import { AdminFormPageHeaderComponent } from '../../shared/ui/admin-form-page-header.component';
import { AdminFormStatusBannerComponent } from '../../shared/ui/admin-form-status-banner.component';

@Component({
  selector: 'app-campaign-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, AdminFormPageHeaderComponent, AdminFormStatusBannerComponent],
  template: `
    <section class="page">
      <app-admin-form-page-header
        eyebrow="Kampanya Formu"
        [title]="isEditMode() ? 'Kampanya düzenle' : 'Kampanya oluştur / düzenle'"
        [description]="isEditMode() ? 'Seçili kampanyanın mobil görünümünü ve yayın durumunu bu formdan güncelle.' : 'Mobil uygulamada yayınlanacak kartın tüm temel alanlarını tek formdan düzenle.'"
      >
        <button header-actions type="button" class="ghost-btn" (click)="saveDraft()" [disabled]="isSubmitting()">
          {{ isEditMode() ? 'Taslağa Al' : 'Taslak Kaydet' }}
        </button>
        <button header-actions type="button" class="primary-btn" (click)="publishCampaign()" [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Kaydediliyor...' : isEditMode() ? 'Değişiklikleri Yayınla' : 'Yayına Hazırla' }}
        </button>
      </app-admin-form-page-header>

      <app-admin-form-status-banner
        [state]="submitState()"
        [successMessage]="isEditMode() ? 'Kampanya güncellendi ve listeye yansıtıldı.' : 'Yeni kampanya oluşturuldu ve listeye eklendi.'"
        errorMessage="Form kaydedilemedi. Lütfen zorunlu alanları kontrol et."
      />

      <div class="layout-grid">
        <form class="form-card" [formGroup]="campaignForm" (ngSubmit)="publishCampaign()">
          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Temel Bilgiler</div>
                <h3>Kampanya kimliği</h3>
              </div>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Banka Adı</span>
                <input formControlName="bankName" placeholder="Örn: Akbank" />
              </label>
              <label>
                <span>Kategori</span>
                <input formControlName="category" placeholder="Örn: Akaryakıt" />
              </label>
            </div>

            <div class="section-grid">
              <label>
                <span>Kampanya Başlığı</span>
                <input formControlName="title" placeholder="Örn: Akaryakıt Harcamana 500 TL Nakit İade" />
              </label>
              <label>
                <span>Kısa Açıklama</span>
                <textarea formControlName="shortDescription" placeholder="Kart üzerinde görünecek kısa kampanya özeti"></textarea>
              </label>
            </div>
          </section>

          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Ödül ve Yayın</div>
                <h3>Kullanıcıya görünen teklif alanları</h3>
              </div>
            </div>

            <div class="section-grid three-col">
              <label>
                <span>Reward Text</span>
                <input formControlName="rewardText" placeholder="500 TL" />
              </label>
              <label>
                <span>Reward Type</span>
                <select formControlName="rewardType">
                  <option value="cashback">Cashback</option>
                  <option value="puan">Puan</option>
                  <option value="mil">Mil</option>
                </select>
              </label>
              <label>
                <span>Deadline Text</span>
                <input formControlName="deadlineText" placeholder="Son 6 gün" />
              </label>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Geçerlilik Aralığı</span>
                <input formControlName="validDateRange" placeholder="1 Nisan - 27 Nisan" />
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
                <div class="section-eyebrow">Tracking Kurgusu</div>
                <h3>Progressive akış ve yönlendirme metinleri</h3>
              </div>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Progressive Kampanya</span>
                <select formControlName="isProgressive">
                  <option value="true">Evet</option>
                  <option value="false">Hayır</option>
                </select>
              </label>
              <label>
                <span>Progress Target</span>
                <input formControlName="progressTarget" placeholder="4" />
              </label>
            </div>

            <div class="section-grid">
              <label>
                <span>Next Action Text</span>
                <textarea formControlName="nextActionText" placeholder="Örn: 2 farklı günde daha 750 TL ve üzeri yakıt alışverişi yap."></textarea>
              </label>
              <label>
                <span>Koşullar</span>
                <textarea formControlName="termsText" placeholder="Her satıra bir kural yazılabilir."></textarea>
              </label>
            </div>
          </section>
        </form>

        <div class="side-panel">
          <div class="preview-card">
            <div class="eyebrow">Mobil Önizleme</div>
            <div class="mobile-card">
              <div class="bank">{{ preview().bankName }}</div>
              <h3>{{ preview().title }}</h3>
              <p>{{ preview().shortDescription }}</p>
              <div class="mobile-footer">
                <span class="reward">{{ preview().rewardText }}</span>
                <span class="deadline">{{ preview().deadlineText }}</span>
              </div>
            </div>
          </div>

          <div class="helper-card">
            <div class="helper-title">Form Sağlığı</div>
            <ul>
              <li [class.ok]="campaignForm.controls.title.valid">Başlık alanı doldurulmuş olmalı.</li>
              <li [class.ok]="campaignForm.controls.shortDescription.valid">Kısa açıklama okunabilir olmalı.</li>
              <li [class.ok]="!preview().isProgressive || !!preview().nextActionText">Progressive kampanyalarda next action alanı doldurulmalı.</li>
            </ul>
          </div>

          <div class="helper-card">
            <div class="helper-title">Kayıt Durumu</div>
            <ul>
              <li>Kampanya modu: <strong>{{ isEditMode() ? 'Düzenleme' : 'Yeni kayıt' }}</strong></li>
              <li>Form durumu: <strong>{{ campaignForm.valid ? 'Geçerli' : 'Eksik alan var' }}</strong></li>
              <li>Hedef aksiyon: <strong>{{ preview().status === 'live' ? 'Yayına alınacak' : 'Taslak olarak saklanacak' }}</strong></li>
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
      textarea { min-height: 120px; resize: vertical; }
      .mobile-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); color: white; border-radius: 24px; padding: 24px; display: grid; gap: 12px; }
      .bank { color: #ffb06a; font-weight: 800; }
      .mobile-card h3 { margin: 0; font-size: 24px; line-height: 1.25; color: white; }
      .mobile-card p { color: #d6e3f5; }
      .mobile-footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 4px; flex-wrap: wrap; }
      .reward { color: #8ff0a4; font-weight: 900; }
      .deadline { color: #d6e3f5; font-weight: 700; }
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
        .two-col, .three-col { grid-template-columns: 1fr; }
        .header-actions { display: grid; grid-template-columns: 1fr; }
        .header-actions button { width: 100%; }
      }
    `,
  ],
})
export class CampaignFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly adminData = inject(AdminDataService);

  private readonly campaignId = computed(() => this.route.snapshot.paramMap.get('id'));
  protected readonly isEditMode = computed(() => this.campaignId() !== 'new' && !!this.campaignId());
  protected readonly submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly isSubmitting = computed(() => this.submitState() === 'submitting');

  private readonly currentCampaign = computed(() => {
    const id = this.campaignId();
    return id ? this.adminData.getCampaignById(id)() : null;
  });

  protected readonly campaignForm = this.fb.nonNullable.group({
    bankName: ['Akbank', [Validators.required]],
    category: ['Akaryakıt', [Validators.required]],
    title: ['Akaryakıt Harcamana 500 TL Nakit İade', [Validators.required, Validators.minLength(8)]],
    shortDescription: ['4 farklı günde 750 TL ve üzeri yakıt alışverişine özel.', [Validators.required, Validators.minLength(12)]],
    rewardText: ['500 TL', [Validators.required]],
    rewardType: ['cashback', [Validators.required]],
    deadlineText: ['Son 6 gün', [Validators.required]],
    validDateRange: ['1 Nisan - 27 Nisan', [Validators.required]],
    status: ['live', [Validators.required]],
    isProgressive: ['true', [Validators.required]],
    progressTarget: ['4'],
    nextActionText: ['2 farklı günde daha 750 TL ve üzeri yakıt alışverişi yap.'],
    termsText: ['Her işlem en az 750 TL olmalı\nİşlemler farklı günlerde yapılmalı'],
  });

  constructor() {
    effect(() => {
      const campaign = this.currentCampaign();
      if (!campaign) {
        return;
      }

      this.campaignForm.patchValue({
        bankName: campaign.bankName,
        category: campaign.category,
        title: campaign.title,
        shortDescription: campaign.shortDescription,
        rewardText: campaign.rewardText,
        rewardType: campaign.rewardType,
        deadlineText: campaign.deadlineText,
        validDateRange: campaign.validDateRange,
        status: campaign.status,
        isProgressive: campaign.isProgressive ? 'true' : 'false',
        progressTarget: campaign.progressTarget ? String(campaign.progressTarget) : '',
        nextActionText: campaign.nextActionText ?? '',
        termsText: campaign.terms.join('\n'),
      }, { emitEvent: false });
    });
  }

  protected readonly preview = computed(() => {
    const value = this.campaignForm.getRawValue();
    return {
      ...value,
      isProgressive: value.isProgressive === 'true',
      terms: value.termsText
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean),
    };
  });

  protected saveDraft() {
    this.submit('draft');
  }

  protected publishCampaign() {
    this.submit('live');
  }

  private submit(status: 'draft' | 'live') {
    if (this.campaignForm.invalid) {
      this.campaignForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.submitState.set('submitting');

    const preview = this.preview();
    const payload: AdminCampaignUpsertPayload = {
      bankName: preview.bankName,
      category: preview.category,
      title: preview.title,
      shortDescription: preview.shortDescription,
      rewardText: preview.rewardText,
      rewardType: preview.rewardType as AdminRewardType,
      deadlineText: preview.deadlineText,
      validDateRange: preview.validDateRange,
      status,
      isProgressive: preview.isProgressive,
      progressTarget: preview.progressTarget ? Number(preview.progressTarget) : undefined,
      nextActionText: preview.nextActionText?.trim() || undefined,
      terms: preview.terms,
    };

    if (this.isEditMode() && this.campaignId()) {
      void this.adminData.updateCampaign(this.campaignId()!, payload);
    } else {
      void this.adminData.createCampaign(payload);
    }

    this.campaignForm.patchValue({ status });
    this.submitState.set('success');

    setTimeout(() => {
      void this.router.navigate(['/campaigns']);
    }, 500);
  }
}
