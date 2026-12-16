import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CheckoutDrawerComponent } from './features/checkout-drawer/checkout-drawer.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  imports: [RouterOutlet, NavbarComponent, FooterComponent, CheckoutDrawerComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
