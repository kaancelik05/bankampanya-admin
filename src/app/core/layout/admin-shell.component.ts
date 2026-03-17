import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <aside class="sidebar" [class.mobile-hidden]="mobileMenuOpen() === false">
        <div class="sidebar-top">
          <div class="brand-row">
            <div class="brand">
              <div class="brand-mark">B</div>
              <div>
                <div class="brand-title">Bankampanya</div>
                <div class="brand-subtitle">Web Admin</div>
              </div>
            </div>
            <button type="button" class="close-sidebar" (click)="closeMobileMenu()">✕</button>
          </div>

          <div class="workspace-card">
            <div class="workspace-label">Çalışma Alanı</div>
            <strong>İçerik Operasyonları</strong>
            <span>Mobil ve admin akışları uyumlu yönetiliyor</span>
          </div>
        </div>

        <nav class="nav">
          <a routerLink="/dashboard" routerLinkActive="active" (click)="closeMobileMenu()">Dashboard</a>
          <a routerLink="/campaigns" routerLinkActive="active" (click)="closeMobileMenu()">Kampanyalar</a>
          <a routerLink="/tracking" routerLinkActive="active" (click)="closeMobileMenu()">Takip Yapıları</a>
          <a routerLink="/credits" routerLinkActive="active" (click)="closeMobileMenu()">Kredi Teklifleri</a>
          <a routerLink="/notifications" routerLinkActive="active" (click)="closeMobileMenu()">Bildirimler</a>
          <a routerLink="/assistant-content" routerLinkActive="active" (click)="closeMobileMenu()">AI İçerikleri</a>
          <a routerLink="/users" routerLinkActive="active" (click)="closeMobileMenu()">Kullanıcılar</a>
          <a routerLink="/settings" routerLinkActive="active" (click)="closeMobileMenu()">Ayarlar</a>
        </nav>

        <div class="sidebar-footer">
          <div class="footer-card">
            <div class="footer-label">Sistem Durumu</div>
            <strong>UI Fazı Aktif</strong>
            <span>Mock data + backend-ready yapı hazırlanıyor</span>
          </div>
        </div>
      </aside>

      <main class="content">
        <header class="topbar">
          <div class="topbar-main">
            <button type="button" class="menu-toggle" (click)="toggleMobileMenu()">☰</button>
            <div>
              <div class="topbar-eyebrow">Admin Panel</div>
              <h1>Bankampanya Yönetimi</h1>
            </div>
          </div>
          <div class="topbar-actions">
            <button>Yayın Akışı</button>
            <button>Filtreler</button>
            <button class="primary">Yeni Kampanya</button>
          </div>
        </header>

        <section class="page-content">
          <router-outlet />
        </section>
      </main>
    </div>
  `,
  styles: [
    `
      .shell {
        display: grid;
        grid-template-columns: 300px 1fr;
        min-height: 100vh;
      }

      .sidebar {
        padding: 24px;
        background: linear-gradient(180deg, #13284b 0%, #1d3a66 100%);
        color: white;
        display: flex;
        flex-direction: column;
        gap: 24px;
        border-right: 1px solid rgba(255,255,255,0.06);
        transition: transform .24s ease, opacity .24s ease;
      }

      .sidebar-top,
      .sidebar-footer {
        display: grid;
        gap: 16px;
      }

      .brand-row {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .brand-mark {
        width: 46px;
        height: 46px;
        border-radius: 16px;
        background: linear-gradient(135deg, #ff7a00 0%, #ff9a42 100%);
        display: grid;
        place-items: center;
        font-weight: 900;
        box-shadow: 0 12px 24px rgba(255, 122, 0, 0.22);
      }

      .brand-title {
        font-size: 16px;
        font-weight: 800;
      }

      .brand-subtitle {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.72);
      }

      .close-sidebar,
      .menu-toggle {
        display: none;
        border: 1px solid rgba(255,255,255,0.14);
        background: rgba(255,255,255,0.08);
        color: white;
        border-radius: 12px;
        width: 40px;
        height: 40px;
        font-size: 18px;
        align-items: center;
        justify-content: center;
      }

      .workspace-card,
      .footer-card {
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 18px;
        padding: 16px;
        display: grid;
        gap: 6px;
      }

      .workspace-label,
      .footer-label {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: .08em;
        color: #ffb06a;
      }

      .workspace-card strong,
      .footer-card strong {
        font-size: 15px;
      }

      .workspace-card span,
      .footer-card span {
        color: rgba(255,255,255,0.72);
        line-height: 1.5;
        font-size: 13px;
      }

      .nav {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .nav a {
        padding: 12px 14px;
        border-radius: 14px;
        color: rgba(255, 255, 255, 0.78);
        font-weight: 700;
        transition: background .2s ease, color .2s ease, transform .2s ease;
      }

      .nav a:hover {
        background: rgba(255,255,255,0.08);
        color: white;
        transform: translateX(2px);
      }

      .nav a.active {
        background: rgba(255, 255, 255, 0.12);
        color: white;
      }

      .content {
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 20px;
        background:
          radial-gradient(circle at top right, rgba(255, 122, 0, 0.10), transparent 22%),
          var(--bg);
      }

      .topbar {
        background: rgba(255, 255, 255, 0.92);
        border: 1px solid var(--border);
        border-radius: var(--radius-xl);
        padding: 20px 24px;
        box-shadow: var(--shadow-soft);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        backdrop-filter: blur(14px);
      }

      .topbar-main {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .topbar-eyebrow {
        color: var(--primary);
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 6px;
      }

      .topbar h1 {
        margin: 0;
        font-size: 28px;
        color: var(--navy);
      }

      .topbar-actions {
        display: flex;
        gap: 10px;
      }

      .topbar-actions button {
        border: 1px solid var(--border);
        background: var(--surface);
        border-radius: 14px;
        padding: 12px 16px;
        font-weight: 700;
        color: var(--navy);
        cursor: pointer;
      }

      .topbar-actions .primary {
        background: var(--primary);
        border-color: var(--primary);
        color: white;
      }

      .page-content {
        min-height: 0;
      }

      @media (max-width: 1180px) {
        .shell { grid-template-columns: 240px 1fr; }
        .content { padding: 20px; }
        .topbar { padding: 18px 20px; }
        .topbar h1 { font-size: 24px; }
      }

      @media (max-width: 960px) {
        .shell { grid-template-columns: 1fr; }

        .sidebar {
          position: fixed;
          inset: 0 auto 0 0;
          width: min(86vw, 320px);
          z-index: 20;
          min-height: 100vh;
          box-shadow: 0 20px 40px rgba(10, 20, 36, 0.28);
        }

        .sidebar.mobile-hidden {
          transform: translateX(-100%);
          opacity: 0;
          pointer-events: none;
        }

        .close-sidebar,
        .menu-toggle {
          display: inline-flex;
        }

        .nav {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }

        .content {
          padding: 18px;
        }

        .topbar {
          flex-direction: column;
          align-items: flex-start;
        }

        .topbar-actions {
          width: 100%;
          flex-wrap: wrap;
        }
      }

      @media (max-width: 640px) {
        .sidebar {
          width: min(92vw, 340px);
          padding: 16px;
        }

        .topbar h1 {
          font-size: 22px;
        }

        .topbar-actions {
          display: grid;
          grid-template-columns: 1fr;
        }

        .topbar-actions button {
          width: 100%;
        }
      }
    `,
  ],
})
export class AdminShellComponent {
  protected readonly mobileMenuOpen = signal(false);

  protected toggleMobileMenu() {
    this.mobileMenuOpen.update((value) => !value);
  }

  protected closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
}
