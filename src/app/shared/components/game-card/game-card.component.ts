import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ButtonComponent } from '../button/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-game-card',
  template: `
    <a [routerLink]="['/game', slug()]" class="game-card">
      <figure>
        <img
          mat-card-image
          ngOptimizedImage
          [src]="image()"
          [alt]="title()"
          width="293"
          height="137"
        />
      </figure>

      <div class="game-info">
        <header class="game-details">
          <h3>{{ title() }}</h3>
        </header>
        <div class="game-actions">
          <app-button size="auto" type="button"
            ><mat-icon>favorite_border</mat-icon></app-button
          >

          <span class="price">{{ price() | currency : 'USD' }}</span>
        </div>
      </div>
    </a>
  `,
  styleUrls: ['./game-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatIconModule,
    MatButtonModule,
    CurrencyPipe,
    ButtonComponent,
    RouterLink,
  ],
})
export class GameCardComponent {
  title = input<string>('');
  image = input<string>();
  price = input<number>();
  slug = input<string>();
}
