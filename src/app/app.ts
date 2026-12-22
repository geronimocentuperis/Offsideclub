import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { inject as injectAnalytics } from '@vercel/analytics';
import { NavegacionService } from './core/services/navegacion.service';
import { CheckoutDrawerComponent } from './features/checkout-drawer/checkout-drawer.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CheckoutDrawerComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // Se instancia al arrancar para escuchar la navegación y recordar el estado del catálogo.
  private readonly navegacion = inject(NavegacionService);

  constructor() {
    injectAnalytics();
  }
}
