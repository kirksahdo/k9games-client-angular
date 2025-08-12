import { Component, forwardRef, input } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseControlValueAccessor } from '../../utils/base-control-value-accessor';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-input',
  imports: [FormsModule, NgClass],
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent extends BaseControlValueAccessor<string> {
  placeholder = input<string>();
  type = input.required<HTMLInputElement['type']>();
  errorMessage = input<string>('');
  mode = input<'default' | 'search'>('default');
}
