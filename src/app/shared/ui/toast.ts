import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from './icon';

@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `<div class="toast" role="status" aria-live="polite" [class.show]="toast.message()">
    @if (toast.message(); as m) { <app-icon name="check" [size]="15" /> {{ m }} }
  </div>`,
  styles: `
    .toast { position: fixed; left: 50%; bottom: 28px; z-index: 80; transform: translate(-50%, 20px);
      display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: var(--radius-pill);
      background: var(--ink); color: #fff; font-size: var(--fs-small); font-weight: 500; opacity: 0; pointer-events: none;
      transition: opacity .25s, transform .25s var(--ease-out); }
    .toast app-icon { color: var(--accent); }
    .toast.show { opacity: 1; transform: translate(-50%, 0); }
  `,
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
