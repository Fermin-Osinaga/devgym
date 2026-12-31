import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TopicStore } from '../topic-store';

@Component({
  imports: [TopicStore, RouterLink],
  selector: 'app-topic-list',
  styleUrl: './topic-list.css',
  templateUrl: './topic-list.html',
})
export class TopicList {
  private readonly store = inject(TopicStore);
  private readonly topics = this.store.topics;
}
