import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuestionCard } from './question-card';
import { empty } from 'rxjs';

describe('QuestionCard', () => {
  let fixture: ComponentFixture<QuestionCard>;
  let page: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(QuestionCard);
    fixture.componentRef.setInput('question', 'What is a signal?');
    fixture.componentRef.setInput('answer', 'A value that tells Angular when it changes.');
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  async function write(text: string) {
    const box = page.querySelector('textarea')!;
    box.value = text;
    box.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function clickButton() {
    page.querySelector('button')!.click();
    await fixture.whenStable();
  }

  it('blocks the button while the box is empty', () => {
    expect(page.querySelector('button')!.disabled).toBe(true);
  });

  it('shows the answer after writing and clicking', async () => {
    await write('my answer');
    await clickButton();
    expect(page.textContent).toContain('A value that tells Angular');
  });

  it('blocks the button when only spaces are typed in', async () => {
    await write("   ");
    expect(page.querySelector('button')!.disabled).toBe(true);
  });

  it('can hide the answer after deleting the text', async () => {
    await write('my answer');
    await clickButton();
    await write('');
    await clickButton();
    expect(page.textContent).not.toContain('A value that tells Angular when it changes');


  });
  
});