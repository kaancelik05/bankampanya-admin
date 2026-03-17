import { Component } from '@angular/core';

@Component({
  selector: 'app-login-page',
  standalone: true,
  template: `
    <section class="page login-page">
      <div class="login-card">
        <div class="eyebrow">Bankampanya Admin</div>
        <h2>Giriş Yap</h2>
        <p>Admin paneline erişmek için hesap bilgilerini gir.</p>
        <div class="form-grid">
          <input type="email" placeholder="E-posta" />
          <input type="password" placeholder="Şifre" />
          <button>Giriş Yap</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page { display: grid; place-items: center; min-height: 100vh; }
    .login-card { width: 100%; max-width: 420px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 32px; box-shadow: var(--shadow-soft); }
    .eyebrow { color: var(--primary); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 8px; }
    h2 { margin: 0 0 8px; color: var(--navy); }
    p { margin: 0 0 20px; color: var(--text-muted); }
    .form-grid { display: grid; gap: 12px; }
    input, button { padding: 14px 16px; border-radius: 14px; font: inherit; }
    input { border: 1px solid var(--border); }
    button { border: none; background: var(--primary); color: white; font-weight: 700; cursor: pointer; }
  `],
})
export class LoginPageComponent {}
