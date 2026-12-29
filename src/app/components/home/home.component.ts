import { Component, OnInit } from '@angular/core';
import { ChatIaComponent } from '../chat-ia/chat-ia.component';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [ChatIaComponent],
})
export class HomeComponent {}
