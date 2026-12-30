import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  protected readonly topic = signal({
    title: 'Event loops',
    explanation: "JavaScript doesn't run everything at once and there is one single thread that follows a set order. The running code first, then all the microtasks, then one task."
  });
} 

