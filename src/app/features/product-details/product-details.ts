import { ProductsService } from './../../core/services/products-service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { __param } from 'tslib';
import { ProductInterface } from '../../core/models/product-interface';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit{
  activatedRoute=inject(ActivatedRoute)
  ProductsService=inject(ProductsService)
  produstsList=signal<ProductInterface[]>([])
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{
    console.log(param.get('id'))
   this.getproductDetails(param.get('id'))
  })}

  getproductDetails(id:any){
    this.ProductsService.getSpecificproduct(id).subscribe({next:(res)=>{console.log(res);}
      
    ,error:(err)=>{console.log(err);

    }})
  }
}
