import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  myHttp=inject(HttpClient)
  basUrl=environment.basUrl
  getAllproduct():Observable<any>{
    return this.myHttp.get(`${this.basUrl}/products`)
  }
  getSpecificproduct(id:string):Observable<any>{
    return this.myHttp.get(`${this.basUrl}/${id}`)
  }
}
