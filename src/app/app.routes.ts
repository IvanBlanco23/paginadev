import { Routes } from '@angular/router';
import { HomeComponent } from './home.component/home.component';
import { ContactComponent } from './contact/contact';
import { BookingComponent } from './booking/booking';
import { ServerComponent } from './server.component/server.component';
import { AboutComponent } from './about.component/about.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'services', component: ServerComponent },
  { path: 'about', component: AboutComponent },
];
