import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AddDishComponent } from './add-dish/add-dish.component';
import { DishesComponent } from './dishes/dishes.component';
import { EditDishComponent } from './edit-dish/edit-dish.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [DishesComponent, AddDishComponent, EditDishComponent],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule,
  ],
  exports: [DishesComponent, AddDishComponent, EditDishComponent],
})
export class DishModule {}