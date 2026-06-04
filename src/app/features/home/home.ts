import { Component} from '@angular/core';
import { CategoriesSection } from './categories-section/categories-section.';
import { ContactSection } from './contact-section/contact-section';
import { FeaturedProducts } from './featured-products/featured-products';
import { MainSlider } from './main-slider/main-slider';
import { Offers } from './offers/offers';




@Component({
  selector: 'app-home',
  imports: [CategoriesSection,ContactSection,FeaturedProducts,MainSlider,Offers],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home{}
