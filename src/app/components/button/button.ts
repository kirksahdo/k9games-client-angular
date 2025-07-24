import { Component, computed, input, output } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class ButtonComponent {
  size = input<'small' | 'medium' | 'large'>('medium');
  fullWidth = input<boolean>(false);

  buttonClasses = computed(() => {
    return {
      btn: true,
      ['btn-' + this.size()]: true,
      'btn-full-width': this.fullWidth(),
    };
  });

  onClick = output<void>();
}
