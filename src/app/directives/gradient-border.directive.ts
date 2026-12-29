import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  Renderer2,
  OnDestroy,
  OnChanges
} from '@angular/core';

export interface GradientConfiguration {
  delay?: number;
  colors?: string[];
  thickness?: string;
}

@Directive({
  selector: '[appGradientBorder]',
  standalone: true
})
export class GradientBorderDirective
  implements OnDestroy, OnChanges {

  @Input('appGradientBorder')
  config: GradientConfiguration = {};

  private timer: ReturnType<typeof setTimeout> | null = null;

  private active = false;

  private readonly defaultColors = [
    '#ff0080',
    '#7928ca',
    '#0070f3',
    '#00dfd8',
    '#ff0080'
  ];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {
    if (this.active) {
      this.applyBorder();
    }
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.clearTimer();

    this.timer = setTimeout(() => {
      this.applyBorder();
      this.active = true;
    }, this.config?.delay ?? 1000);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.clearTimer();
    this.removeBorder();
  }

  private applyBorder(): void {
    const colors = this.config?.colors?.length
      ? this.config.colors
      : this.defaultColors;

    const thickness = this.config?.thickness ?? '2px';

    this.renderer.setStyle(
      this.el.nativeElement,
      '--gradient-colors',
      colors.join(', ')
    );

    this.renderer.setStyle(
      this.el.nativeElement,
      '--gradient-thickness',
      thickness
    );

    this.renderer.addClass(
      this.el.nativeElement,
      'gradient-border-active'
    );
  }

  private removeBorder(): void {
    this.renderer.removeClass(
      this.el.nativeElement,
      'gradient-border-active'
    );

    this.renderer.removeStyle(
      this.el.nativeElement,
      '--gradient-colors'
    );

    this.renderer.removeStyle(
      this.el.nativeElement,
      '--gradient-thickness'
    );

    this.active = false;
  }

  private clearTimer(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
    this.removeBorder();
  }
}