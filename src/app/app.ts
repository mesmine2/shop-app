import { Component, signal } from '@angular/core';
import { Header } from './component/header/header';
import { Container } from "./component/container/container";
import { Footer } from "./component/footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Container, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('shop-app');
}
