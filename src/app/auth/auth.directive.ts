import {
  Directive,
  effect,
  inject,
  input,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { AuthService } from './auth.service';
import { Permission } from './auth.model';

@Directive({
  selector: '[appAuth]',
  standalone: true,
})
export class AuthDirective {
  private readonly authService = inject(AuthService);
  private readonly vc = inject(ViewContainerRef);
  private readonly templateRef = inject(TemplateRef);
  userType = input.required<Permission>({ alias: 'appAuth' });

  constructor() {
    effect(() => {
      if (this.authService.activePermission() === this.userType()) {
        this.vc.createEmbeddedView(this.templateRef);
        // this.vc.
      } else {
        this.vc.clear();
      }
    });
  }
}
