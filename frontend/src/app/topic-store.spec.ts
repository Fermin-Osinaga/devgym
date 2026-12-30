import { TestBed } from '@angular/core/testing';
import { TopicStore } from './topic-store';

describe('TopicStore', () => {
  let service: TopicStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TopicStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
