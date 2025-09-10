import { NgClass } from '@angular/common';
import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-heading',
  imports: [NgClass],
  templateUrl: './heading.component.html',
  styleUrl: './heading.component.scss',
})
export class HeadingComponent {
  bar = input<'vertical' | 'horizontal'>('horizontal');
  color = input<'primary' | 'secondary'>('primary');
  labelColor = input<'black' | 'white'>('black');
  size = input<'normal' | 'large' | 'small'>('normal');

  headingClasses = computed(() => ({
    heading: true,
    'bar-horizontal': this.bar() === 'horizontal',
    ['color-' + this.color()]: true,
    ['size-' + this.size()]: true,
    ['label-' + this.labelColor()]: true,
  }));
}
