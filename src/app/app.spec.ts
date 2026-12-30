import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('story progress', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [App] });
  });

  it('restores choices, including after going back and restarting', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.start();
    app.choose('decision', app.story.decision.choices![0]);
    app.choose('move', app.story.move.choices![0]);
    let restored = TestBed.createComponent(App).componentInstance;
    expect(restored.sceneId()).toBe('community');
    expect(restored.history()).toHaveLength(2);
    restored.back();
    restored = TestBed.createComponent(App).componentInstance;
    expect(restored.sceneId()).toBe('move');
    expect(restored.history()).toHaveLength(1);
    restored.start();
    restored = TestBed.createComponent(App).componentInstance;
    expect(restored.sceneId()).toBe('decision');
    expect(restored.history()).toHaveLength(0);
  });

  it('ignores invalid saved choices', () => {
    localStorage.setItem('parallel-me-progress', JSON.stringify(['unknown']));
    expect(TestBed.createComponent(App).componentInstance.sceneId()).toBeNull();
  });
});
