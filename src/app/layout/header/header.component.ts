import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
 
interface NavItem {
  label: string;
  path: string;
}
 
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  styleUrl: './header.component.css',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly items: NavItem[] = [
    { label: 'Agentes', path: '/agentes' },
    { label: 'Accesorios', path: '/accesorios' },
    { label: 'Modos de juego', path: '/modos-de-juego' },
    { label: 'Mapas', path: '/mapas' },
    { label: 'Armas', path: '/armas' },
  ];
 
  protected readonly menuOpen = signal(false);
 
  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
 
  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
 