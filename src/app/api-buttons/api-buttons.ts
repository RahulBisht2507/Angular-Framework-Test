import { Component } from '@angular/core';
import { Api } from '../api';

@Component({
  selector: 'app-api-buttons',
  standalone: false,
  templateUrl: './api-buttons.html',
  styleUrls: ['./api-buttons.scss']
})
export class ApiButtons {

  responseData: any = "Nothing";

  constructor(private api: Api) {}

  fetchUsers() {
    this.api.getUsers().subscribe(res => {
      this.responseData = res;
    });
  }

  fetchProducts() {
    this.api.getProducts().subscribe(res => {
      this.responseData = res;
    });
  }

  fetchOrders() {
    this.api.getOrders().subscribe(res => {
      this.responseData = res;
    });
  }

  fetchHello(){
    this.api.getHello().subscribe(res =>{
      this.responseData = res.message;
      console.log("Response Dta",this.responseData);
    })
  }
}
