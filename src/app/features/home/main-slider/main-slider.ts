import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-main-slider',
  imports: [RouterLink],
  templateUrl: './main-slider.html',
  styleUrl: './main-slider.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class MainSlider {}
