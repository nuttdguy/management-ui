// filepath: src/app/dish/dish.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AddDishComponent } from './add-dish/add-dish.component';
import { DishesComponent } from './dishes/dishes.component';
import { EditDishComponent } from './edit-dish/edit-dish.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule,
    DishesComponent,
    AddDishComponent,
    EditDishComponent
  ],
  exports: [DishesComponent, AddDishComponent, EditDishComponent],
})
export class DishModule {}