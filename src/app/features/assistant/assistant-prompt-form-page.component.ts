import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminAssistantPromptUpsertPayload } from '../../core/models/admin.models';
import { AdminDataService } from '../../core/services/admin-data.service';
import { AdminFormPageHeaderComponent } from '../../shared/ui/admin-form-page-header.component';
import { AdminFormStatusBannerComponent } from '../../shared/ui/admin-form-status-banner.component';

@Component({
  selector: 'app-assistant-prompt-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, AdminFormPageHeaderComponent, AdminFormStatusBannerComponent],
  template: `
    <section class="page">
      <app-admin-form-page-header
        eyebrow="AI Prompt Formu"
        [title]="isEditMode() ? 'AI prompt içeriğini düzenle' : 'Yeni AI prompt oluştur'"
        [description]="isEditMode() ? 'Seçili AI prompt metnini ve ton bilgisini bu formdan güncelle.' : 'Mobil AI Asistan için yeni hızlı başlangıç prompt içeriği oluştur.'"
      >
        <button header-actions type="button" class="ghost-btn" (click)="savePrompt()" [disabled]="isSubmitting()">Kaydet</button>
        <button header-actions type="button" class="primary-btn" (click)="publishPrompt()" [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Kaydediliyor...' : isEditMode() ? 'Promptu Güncelle' : 'Promptu Oluştur' }}
        </button>
      </app-admin-form-page-header>

      <app-admin-form-status-banner
        [state]="submitState()"
        [successMessage]="isEditMode() ? 'AI prompt güncellendi.' : 'Yeni AI prompt oluşturuldu.'"
        errorMessage="AI prompt kaydedilemedi. Lütfen alanları kontrol et."
      />

      <div class="layout-grid">
        <form class="form-card" [formGroup]="promptForm" (ngSubmit)="publishPrompt()">
          <section class="form-section">
            <div class="section-head">
              <div>
                <div class="section-eyebrow">Prompt İçeriği</div>
                <h3>Kullanıcıya görünen metin</h3>
              </div>
            </div>

            <div class="section-grid">
              <label>
                <span>Prompt Metni</span>
                <textarea formControlName="text" placeholder="Örn: Bu ay market alışverişlerinde en avantajlı kampanyalar hangileri?"></textarea>
              </label>
              <label>
                <span>Tone</span>
                <input formControlName="tone" placeholder="Örn: Karşılaştırma odaklı" />
              </label>
            </div>
          </section>
        </form>

        <div class="side-panel">
          <div class="preview-card">
            <div class="eyebrow">Mobil Önizleme</div>
            <div class="prompt-preview-card">
              <div class="preview-label">Hazır Prompt</div>
              <h3>{{ preview().text }}</h3>
              <span class="preview-tone">{{ preview().tone }}</span>
            </div>
          </div>

          <div class="helper-card">
            <div class="helper-title">Form Sağlığı</div>
            <ul>
              <li [class.ok]="promptForm.controls.text.valid">Prompt metni doldurulmuş olmalı.</li>
              <li [class.ok]="promptForm.controls.tone.valid">Tone alanı içerik sınıflaması için boş bırakılmamalı.</li>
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
      .form-section { display: grid; gap: 16px; }
      .section-head h3 { margin: 0; color: var(--navy); font-size: 20px; }
      .side-panel { display: grid; gap: 16px; position: sticky; top: 20px; }
      .section-grid { display: grid; gap: 14px; }
      label { display: grid; gap: 8px; }
      label span { color: var(--navy); font-weight: 700; font-size: 13px; }
      input, textarea { width: 100%; padding: 14px 16px; border: 1px solid var(--border); border-radius: 14px; font: inherit; background: var(--surface); color: var(--navy); }
      textarea { min-height: 160px; resize: vertical; }
      .prompt-preview-card { background: linear-gradient(135deg, var(--navy) 0%, #274a78 100%); color: white; border-radius: 24px; padding: 24px; display: grid; gap: 14px; }
      .preview-label { color: #ffb06a; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; }
      .prompt-preview-card h3 { margin: 0; font-size: 24px; line-height: 1.35; color: white; }
      .preview-tone { color: #8ff0a4; font-weight: 800; }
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
        .header-actions { display: grid; grid-template-columns: 1fr; }
        .header-actions button { width: 100%; }
      }
    `,
  ],
})
export class AssistantPromptFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly adminData = inject(AdminDataService);

  private readonly promptId = computed(() => this.route.snapshot.paramMap.get('id'));
  private readonly currentPrompt = computed(() => {
    const id = this.promptId();
    return id ? this.adminData.getAssistantPromptById(id)() : null;
  });

  protected readonly isEditMode = computed(() => this.promptId() !== 'new' && !!this.promptId());
  protected readonly submitState = signal<'idle' | 'submitting' | 'success' | 'error'>('idle');
  protected readonly isSubmitting = computed(() => this.submitState() === 'submitting');

  protected readonly promptForm = this.fb.nonNullable.group({
    text: ['Akaryakıtta en çok hangi kartımla kazanırım?', [Validators.required, Validators.minLength(8)]],
    tone: ['Yüksek etkileşim', [Validators.required]],
  });

  protected readonly preview = computed(() => this.promptForm.getRawValue());

  constructor() {
    effect(() => {
      const prompt = this.currentPrompt();
      if (!prompt) {
        return;
      }

      this.promptForm.patchValue(
        {
          text: prompt.text,
          tone: prompt.tone,
        },
        { emitEvent: false },
      );
    });
  }

  protected savePrompt() {
    this.submit();
  }

  protected publishPrompt() {
    this.submit();
  }

  private submit() {
    if (this.promptForm.invalid) {
      this.promptForm.markAllAsTouched();
      this.submitState.set('error');
      return;
    }

    this.submitState.set('submitting');

    const raw = this.promptForm.getRawValue();
    const payload: AdminAssistantPromptUpsertPayload = {
      text: raw.text,
      tone: raw.tone,
    };

    if (this.isEditMode() && this.promptId()) {
      this.adminData.updateAssistantPrompt(this.promptId()!, payload);
    } else {
      this.adminData.createAssistantPrompt(payload);
    }

    this.submitState.set('success');

    setTimeout(() => {
      void this.router.navigate(['/assistant-content']);
    }, 500);
  }
}
