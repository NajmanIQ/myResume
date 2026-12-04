import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Hobbies } from './pages/hobbies/hobbies';
import { Photography } from './pages/photography/photography';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'hobbies', component: Hobbies },
  { path: 'photography', component: Photography },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' } // unknown path → Home
];
