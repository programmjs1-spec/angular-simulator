import {
  Directive,
  HostListener,
  HostBinding
} from '@angular/core';

@Directive({
  selector: '[appBoldOnHover]',
  standalone: true
})
export class BoldOnHoverDirective {

  @HostBinding('style.fontWeight')
  fontWeight: string | null = null;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.fontWeight = 'bold';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.fontWeight = null;
  }
}