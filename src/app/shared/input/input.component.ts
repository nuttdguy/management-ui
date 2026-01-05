import { Component, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class InputComponent implements OnInit {
  @Input() control: FormControl = new FormControl();
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() format = '';
  @Input() showPasswordToggle = false;
  
  showPassword = signal(false);

  constructor() {}

  ngOnInit(): void {}
  
  togglePasswordVisibility(): void {
    this.showPassword.update(value => !value);
  }
  
  getInputType(): string {
    if (this.type === 'password' && this.showPasswordToggle) {
      return this.showPassword() ? 'text' : 'password';
    }
    return this.type;
  }
}
