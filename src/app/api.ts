import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
   constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get('http://localhost:3000/users');
  }

  getProducts() {
    return this.http.get('http://localhost:3000/products');
  }

  getOrders() {
    return this.http.get('http://localhost:3000/orders');
  }

  getHello(): Observable<any>{
    return this.http.get('http://localhost:3000/hello');
  }
}
