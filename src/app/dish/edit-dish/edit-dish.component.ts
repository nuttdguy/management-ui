import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-edit-dish',
    templateUrl: './edit-dish.component.html',
    styleUrls: ['./edit-dish.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class EditDishComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
