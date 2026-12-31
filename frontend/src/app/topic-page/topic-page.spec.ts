import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopicPage } from './topic-page';



describe('TopicPage', () => {
  
  let fixture: ComponentFixture<TopicPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicPage],
    }).compileComponents();
    

    fixture = TestBed.createComponent(TopicPage);
    fixture.componentRef.setInput('id', 'signals');
   
    await fixture.whenStable();
  });

  it('shows the topic from the address', () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('signal');
  });
  

  
});
