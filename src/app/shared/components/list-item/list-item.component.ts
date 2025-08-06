import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-list-item',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './list-item.component.html',
  styleUrl: './list-item.component.scss',
})
export class ListItemComponent {
  routerLink = input<string>();
  onClick = input<() => void>();
}
