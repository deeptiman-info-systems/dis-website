import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Header } from './components/common/header/header';
import { Footer } from "./components/common/footer/footer";
import { Services } from "./components/common/services/services";
import { Clients } from "./components/clients/clients";
import { Contact } from "./components/contact/contact";
import { Consultation } from './components/consultation/consultation';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, RouterModule, Services, Clients, Contact,Consultation],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('DIS');
}
