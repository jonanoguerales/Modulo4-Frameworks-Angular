import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu-public',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-public.component.html',
  styleUrl: './menu-public.component.scss',
})
export class MenuPublicComponent {}
