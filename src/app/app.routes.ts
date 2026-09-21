import { Routes } from '@angular/router';
import { Hero } from './components/hero/hero';
import { CategoryWork } from './components/category-work/category-work';

// Main home component wrapper
import { Component } from '@angular/core';
import { Hero as HeroComp } from './components/hero/hero';
import { Statistics } from './components/statistics/statistics';
import { LatestWork } from './components/latest-work/latest-work';
import { Testimonials } from './components/testimonials/testimonials';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-home',
  imports: [HeroComp, Statistics, LatestWork, Testimonials, Contact],
  template: `
    <app-hero></app-hero>
    <app-statistics></app-statistics>
    <app-latest-work></app-latest-work>
    <app-testimonials></app-testimonials>
    <app-contact></app-contact>
  `,
  standalone: true
})
export class Home {}

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Portfolio'
  },
  {
    path: 'work/:category',
    component: CategoryWork,
    title: 'Category Work'
  }
];
