import { Component, computed, inject, input } from '@angular/core';
import { TopicStore } from '../topic-store';
import { QuestionCard } from '../question-card/question-card';
@Component({
  imports: [QuestionCard],
  selector: 'app-topic-page',
  styleUrl: './topic-page.css',
  templateUrl: './topic-page.html',
})
export class TopicPage {
  private readonly store = inject(TopicStore);
  protected readonly topic = computed(() => this.store.topics().find(topic => topic.id === this.id() ));

  readonly id = input.required<string>();
}
