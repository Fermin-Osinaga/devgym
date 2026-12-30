import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuestionCard } from './question-card/question-card';
import { TopicStore } from './topic-store';

@Component({
  imports: [RouterOutlet, QuestionCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  private readonly store = inject(TopicStore);
  protected readonly topic = this.store.topic;
  
  
  

} 

