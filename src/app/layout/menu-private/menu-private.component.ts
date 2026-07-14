import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu-private',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-private.component.html',
  styleUrl: './menu-private.component.scss',
})
export class MenuPrivateComponent {}
