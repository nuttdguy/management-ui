import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-add-restaurant',
    templateUrl: './add-restaurant.component.html',
    styleUrls: ['./add-restaurant.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class AddRestaurantComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
