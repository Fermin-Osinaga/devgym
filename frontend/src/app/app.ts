import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuestionCard } from './question-card/question-card';

@Component({
  imports: [RouterOutlet, QuestionCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  protected readonly topic = signal({
    title: 'Event loops',
    explanation: "JavaScript doesn't run everything at once and there is one single thread that follows a set order. The running code first, then all the microtasks, then one task.",
    questions: [
      {
        id: 1,
        question: "Why doesn't a setTimeout of 0 run immediately?",
        answer: 'Because its callback goes to the task queue, so it only runs after the current code has finished and the microtask queue is empty.', // your answer from before
      },
      {
        id: 2,
        question: 'What does the user see if your code keeps the thread busy for 5 seconds and why?', // a new one, written by you
        answer: "The page looks frozen. JavaScript has only one thread, so while it's busy the browser can't update the screen or react to clicks.",
      },
    ]
  });
  
  

} 

