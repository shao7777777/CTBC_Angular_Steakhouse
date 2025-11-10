import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Story } from './pages/story/story';
import { Product } from './pages/product/product';
import { News } from './pages/news/news';
import { Faq } from './pages/faq/faq';
import { pathToFileURL } from 'url';
import { Contact } from './pages/contact/contact';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, title: 'Welcome to Steakhouse!' },
  { path: 'navbar', component: Navbar, title: '' },
  { path: 'footer', component: Footer, title: '' },
  { path: 'story', component: Story, title: 'About Us' },
  { path: 'product', component: Product, title: 'Products' },
  { path: 'news', component: News, title: 'Lastest News' },
  { path: 'faq', component: Faq, title: 'FAQ' },
  { path: 'contact', component: Contact, title: 'Contact Us' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
