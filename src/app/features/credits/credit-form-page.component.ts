import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminCreditType, AdminCreditUpsertPayload } from '../../core/models/admin.models';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminFormPageHeaderComponent } from '../../shared/ui/admin-form-page-header.component';
import { AdminFormStatusBannerComponent } from '../../shared/ui/admin-form-status-banner.component';

@Component({
  selector: 'app-credit-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, AdminFormPageHeaderComponent, AdminFormStatusBannerComponent],
  template: `
    <section class="page">
      <app-admin-form-page-header
        eyebrow="Kredi Formu"
        [title]="isEditMode() ? 'Kredi teklifini düzenle' : 'Yeni kredi teklifi oluştur'"
        [description]="isEditMode() ? 'Seçili kredi veya nakit avans teklifinin mobil görünümünü bu panelden güncelle.' : 'Mobil kredi ekranında yayınlanacak teklifin tüm ana alanlarını tek formdan oluştur.'"
      >
        <button header-actions type="button" class="ghost-btn" (click)="saveDraft()" [disabled]="isSubmitting()">
          {{ isEditMode() ? 'Taslağa Al' : 'Taslak Kaydet' }}
        </button>
        <button header-actions type="button" class="primary-btn" (click)="publishCredit()" [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Kaydediliyor...' : isEditMode() ? 'Teklifi Güncelle' : 'Teklifi Yayına Hazırla' }}
        </button>
      </app-admin-form-page-header>

      <app-admin-form-status-banner
        [state]="submitState()"
        [successMessage]="isEditMode() ? 'Kredi teklifi güncellendi.' : 'Yeni kredi teklifi oluşturuldu.'"
        errorMessage="Kredi teklifi kaydedilemedi. Lütfen alanları kontrol et."
      />

      <div class="layout-grid">
        <form class="form-card" [formGroup]="creditForm" (ngSubmit)="publishCredit()">
          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Temel Bilgiler</div>
                <h3>Teklif kimliği</h3>
              </div>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Banka Adı</span>
                <input formControlName="bankName" placeholder="Örn: Akbank" />
              </label>
              <label>
                <span>Teklif Türü</span>
                <select formControlName="type">
                  <option value="Kredi">Kredi</option>
                  <option value="Nakit Avans">Nakit Avans</option>
                  <option value="Taksitli Nakit Avans">Taksitli Nakit Avans</option>
                </select>
              </label>
            </div>

            <div class="section-grid two-col">
              <label>
                <span>Alt Tür</span>
                <select formControlName="subtype">
                  <option value="">Seçili değil</option>
                  <option value="İhtiyaç">İhtiyaç</option>
                  <option value="Konut">Konut</option>
                  <option value="Taşıt">Taşıt</option>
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
                <div class="section-eyebrow">Kart İçeriği</div>
                <h3>Kullanıcıya görünen alanlar</h3>
              </div>
            </div>

            <div class="section-grid">
              <label>
                <span>Başlık</span>
                <input formControlName="title" placeholder="Örn: İhtiyaç Kredisi - Hızlı Başvuru" />
              </label>
              <label>
                <span>Detay Özeti</span>
                <textarea formControlName="detailSummary" placeholder="Mobil kredi kartında görünecek kısa açıklama"></textarea>
              </label>
            </div>

            <div class="section-grid three-col">
              <label>
                <span>Oran</span>
                <input formControlName="rate" placeholder="Örn: %3.19" />
              </label>
              <label>
                <span>Tutar Aralığı</span>
                <input formControlName="amountRange" placeholder="Örn: 10.000 - 250.000 TL" />
              </label>
              <label>
                <span>Görünüm Notu</span>
                <input formControlName="displayNote" placeholder="Örn: Kısa başlık kullan" />
              </label>
            </div>
          </section>
        </form>

        <div class="side-panel">
          <div class="preview-card">
            <div class="eyebrow">Mobil Önizleme</div>
            <div class="mobile-card">
              <div class="bank">{{ preview().bankName }}</div>
              <div class="type-pill">{{ preview().type }}</div>
              <h3>{{ preview().title }}</h3>
              <p>{{ preview().detailSummary }}</p>
              <div class="mobile-footer">
                <span class="reward">{{ preview().rate }}</span>
                <span class="deadline">{{ preview().amountRange }}</span>
              </div>
            </div>
          </div>

          <div class="helper-card">
            <div class="helper-title">Form Sağlığı</div>
            <ul>
              <li [class.ok]="creditForm.controls.title.valid">Başlık alanı doldurulmuş olmalı.</li>
              <li [class.ok]="creditForm.controls.detailSummary.valid">Detay özeti yeterince açıklayıcı olmalı.</li>
              <li [class.ok]="creditForm.controls.rate.valid">Oran bilgisi eksik olmamalı.</li>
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
      .type-pill { display: inline-flex; width: fit-content; padding: 8px 12px; border-radius: 999px; background: rgba(255,255,255,0.14); font-weight: 800; }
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
export class CreditFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly adminData = inject(AdminDataService);

  private readonly creditId = computed(() => this.route.snapshot.paramMap.get('id'));
  private readonly currentCredit = computed(() => {
    const id = this.creditId();
    return id ? this.adminData.getCreditById(id)() : null;
  });

  protected readonly isEditMode = computed(() => this.creditId() !== 'new' && !!this.creditId());
  protected readonly submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly isSubmitting = computed(() => this.submitState() === 'submitting');

  protected readonly creditForm = this.fb.nonNullable.group({
    bankName: ['Akbank', [Validators.required]],
    title: ['İhtiyaç Kredisi - Hızlı Başvuru', [Validators.required, Validators.minLength(8)]],
    type: ['Kredi', [Validators.required]],
    subtype: ['İhtiyaç'],
    rate: ['%3.19', [Validators.required]],
    amountRange: ['10.000 - 250.000 TL', [Validators.required]],
    detailSummary: ['Mobil kredi ekranında öne çıkan ihtiyaç kredisi teklifi.', [Validators.required, Validators.minLength(12)]],
    status: ['live', [Validators.required]],
    displayNote: ['Kısa başlık kullan'],
  });

  protected readonly preview = computed(() => this.creditForm.getRawValue());

  constructor() {
    effect(() => {
      const credit = this.currentCredit();
      if (!credit) {
        return;
      }

      this.creditForm.patchValue(
        {
          bankName: credit.bankName,
          title: credit.title,
          type: credit.type,
          subtype: credit.subtype ?? '',
          rate: credit.rate,
          amountRange: credit.amountRange,
          detailSummary: credit.detailSummary,
          status: credit.status,
          displayNote: 'Kısa başlık kullan',
        },
        { emitEvent: false },
      );
    });
  }

  protected saveDraft() {
    this.submit('draft');
  }

  protected publishCredit() {
    this.submit('live');
  }

  private submit(status: 'draft' | 'live') {
    if (this.creditForm.invalid) {
      this.creditForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.submitState.set('submitting');

    const raw = this.creditForm.getRawValue();
    const payload: AdminCreditUpsertPayload = {
      bankName: raw.bankName,
      title: raw.title,
      type: raw.type as AdminCreditType,
      subtype: raw.subtype ? (raw.subtype as 'İhtiyaç' | 'Konut' | 'Taşıt') : undefined,
      rate: raw.rate,
      amountRange: raw.amountRange,
      detailSummary: raw.detailSummary,
      terms: ['Başvuru koşulları admin panelinden güncellenecek.'],
      status,
    };

    if (this.isEditMode() && this.creditId()) {
      void this.adminData.updateCredit(this.creditId()!, payload);
    } else {
      void this.adminData.createCredit(payload);
    }

    this.creditForm.patchValue({ status }, { emitEvent: false });
    this.submitState.set('success');

    setTimeout(() => {
      void this.router.navigate(['/credits']);
    }, 500);
  }
}
