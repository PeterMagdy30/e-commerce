
import { ProductInterface } from './../../../core/models/product-interface';
import { log } from 'console';
import { ProductsService } from './../../../core/services/products-service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-featured-products',
  imports: [RouterLink],
  templateUrl: './featured-products.html',
  styleUrl: './featured-products.css',
})
export class FeaturedProducts implements OnInit{
  ProductsService=inject(ProductsService)
  produstsList=signal<ProductInterface[]>([])
 ngOnInit():void{
    this.getproducts()
  }
  getproducts(){
    this.ProductsService.getAllproduct().subscribe({
      next:(res)=>{
        // console.log(res)
        this.produstsList.set(res.data)
        console.log(this.produstsList())
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  getDiscount(product:ProductInterface): number{
    if (!product.priceAfterDiscount) return 0;
    return Math.round((product.price - product.priceAfterDiscount!)/product.price * 100)
  }
}
