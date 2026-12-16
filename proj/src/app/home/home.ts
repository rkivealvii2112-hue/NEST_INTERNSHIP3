import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carousel } from '../carousel/carousel';

@Component({
  imports: [RouterLink, Carousel],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {}
