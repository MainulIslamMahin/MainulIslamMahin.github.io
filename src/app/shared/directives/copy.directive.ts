import { Directive, inject, input } from '@angular/core';
import { ToastService } from '../../core/services/toast.service';

@Directive({
  selector: '[appCopy]',
  host: { '(click)': 'copy($event)', type: 'button' },
})
export class CopyDirective {
  readonly appCopy = input.required<string>();
  readonly copyLabel = input('Copied');
  private readonly toast = inject(ToastService);

  async copy(ev: Event): Promise<void> {
    ev.preventDefault();
    try {
      await navigator.clipboard.writeText(this.appCopy());
      this.toast.show(`${this.copyLabel()} to clipboard`);
    } catch {
      this.toast.show('Copy failed: please copy manually');
    }
  }
}
