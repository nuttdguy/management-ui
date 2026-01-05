import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  standalone: true,
  imports: [CommonModule],
})
export class TopBarComponent implements OnInit {
  title: string = 'management-ui';

  constructor() {}

  ngOnInit(): void {}
}
