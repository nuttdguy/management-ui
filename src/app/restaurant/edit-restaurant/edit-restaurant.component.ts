import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-edit-restaurant',
    templateUrl: './edit-restaurant.component.html',
    styleUrls: ['./edit-restaurant.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class EditRestaurantComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
