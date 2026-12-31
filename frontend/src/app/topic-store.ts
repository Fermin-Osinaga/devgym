import { Service, signal,  } from '@angular/core';

@Service()
export class TopicStore {
    readonly topics = signal([
        {
            id: 'event-loop',
            title: 'The event loop',
            explanation: "JavaScript doesn't run everything at once and there is one single thread that follows a set order. The running code first, then all the microtasks, then one task.",
            questions: [
              {
                id: 1,
                question: "Why doesn't a setTimeout of 0 run immediately?",
                answer: 'Because its callback goes to the task queue, so it only runs after the current code has finished and the microtask queue is empty.', 
              },
              {
                id: 2,
                question: 'What does the user see if your code keeps the thread busy for 5 seconds and why?', 
                answer: "The page looks frozen. JavaScript has only one thread, so while it's busy the browser can't update the screen or react to clicks.",
              },
            ]
          },
        {
            id: 'signals',
            title: "Signals",
            explanation: "A signal stores a value that can change, and when it does, Angular automatically updates everything that uses it.",
            questions: [
                {
                    id: 1,
                    question: "When do you read a signal with () and when don't you",
                    answer: "When you want to change the value, you dont use () and you use signalName.set(...) instead. If you want to read the value, you use () "

                },
            ]
             }]);

        }

