import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-item',
  imports: [RouterLink],
  templateUrl: './list-item.component.html',
  styleUrl: './list-item.component.scss',
})
export class ListItemComponent {
  routerLink = input<string>();
  onClick = input<() => void>();
  isActive = input<boolean>(false);
}
