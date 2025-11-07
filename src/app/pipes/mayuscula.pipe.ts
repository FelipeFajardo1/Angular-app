// mayuscula-primera.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mayusculaPrimera',
  standalone: true
})
export class MayusculaPrimeraPipe implements PipeTransform {
  transform(valor: string): string {
    if (!valor) return '';
    return valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();
  }
}
