// src/app/shared/base-control-value-accessor.ts
import { ControlValueAccessor } from '@angular/forms';

// Usamos um tipo genérico <T> para o valor
export abstract class BaseControlValueAccessor<T>
  implements ControlValueAccessor
{
  value!: T;

  // O estado de desabilitado
  isDisabled: boolean = false;

  // Funções de callback que serão fornecidas pelo Angular
  onChange: (value: T) => void = () => {};
  onTouched: () => void = () => {};

  // O Angular chama este método para definir o valor inicial
  writeValue(value: T): void {
    this.value = value;
  }

  // Registra a função de callback para quando o valor mudar
  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  // Registra a função de callback para quando o campo for "tocado"
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  // O Angular chama este método para definir o estado de desabilitado
  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}
