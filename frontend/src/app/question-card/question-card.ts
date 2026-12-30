import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-question-card',
  styleUrl: './question-card.css',
  templateUrl: './question-card.html',
})
export class QuestionCard {

  question = input.required<string>();
  answer = input.required<string>();

  protected readonly showAnswer = signal(false);
  protected readonly userAnswer = signal("");
  protected toggleAnswer() {
    this.showAnswer.update(current => !current);
  }
}
