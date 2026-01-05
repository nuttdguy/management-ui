import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-add-dish',
    templateUrl: './add-dish.component.html',
    styleUrls: ['./add-dish.component.scss'],
    standalone: true,
    imports: [CommonModule]
})
export class AddDishComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
