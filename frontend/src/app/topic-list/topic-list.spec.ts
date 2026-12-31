import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopicList } from './topic-list';
import { provideRouter } from '@angular/router';

describe('TopicList', () => {
  let component: TopicList;
  let fixture: ComponentFixture<TopicList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TopicList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('shows a link for each topic', () => {
    const page = fixture.nativeElement as HTMLElement;
    const links = page.querySelectorAll('a');
    expect(links.length).toBe(2);
  })
});
