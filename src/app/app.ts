import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Header } from './components/common/header/header';
import { Footer } from "./components/common/footer/footer";
import { Services } from "./components/common/services/services";
import { Clients } from "./components/clients/clients";
import { Contact } from "./components/contact/contact";
import { Consultation } from './components/consultation/consultation';
import { AppAlertComponent } from "./shared/components/alert/alert";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, RouterModule, Services, Clients, Contact, Consultation, AppAlertComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('DIS');
}
