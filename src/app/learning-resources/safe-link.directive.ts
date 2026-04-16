import {
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
} from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
})
export class SafeLinkDirective {
  private readonly el = inject(ElementRef<HTMLAnchorElement>);

  message = input<string>('Are you sure you want to leave the page?', {
    alias: 'appSafeLink',
  });

  @HostListener('click', ['$event'])
  onLeave(event: Event) {
    const isConfirmed: boolean = confirm(this.message());

    if (!isConfirmed) {
      event.preventDefault();
    } else {
      const el = event.target as HTMLAnchorElement;
      let address = el.href + '?page=1';

      el.href = address;
    }
  }
}
