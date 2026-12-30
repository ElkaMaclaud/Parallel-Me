import { Component, signal } from '@angular/core';

type SceneId = 'decision' | 'move' | 'stay' | 'community' | 'solitude' | 'project' | 'reflection';
type Choice = { label: string; next: SceneId };
type Scene = { text: string; choices?: Choice[] };

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly story: Record<SceneId, Scene> = {
  decision: {
    text: 'До ответа осталось два дня. Как ты поступишь?',
    choices: [
      { label: 'Принять предложение и переехать', next: 'move' },
      { label: 'Остаться и поискать перемены здесь', next: 'stay' },
    ],
  },
  move: {
    text: 'Новый город встречает тебя шумом и одиночеством. Через месяц коллега приглашает тебя на встречу незнакомой компании.',
    choices: [
      { label: 'Пойти, хотя немного страшно', next: 'community' },
      { label: 'Отказаться и провести вечер дома', next: 'solitude' },
    ],
  },
  stay: {
    text: 'Ты остаёшься рядом с близкими, но вопрос о переменах не исчезает. Подруга предлагает вместе начать небольшой проект.',
    choices: [
      { label: 'Попробовать вместе', next: 'project' },
      { label: 'Сначала разобраться, чего я хочу', next: 'reflection' },
    ],
  },
  community: { text: 'На встрече ты знакомишься с людьми, которые тоже недавно переехали. Город всё ещё чужой, но теперь в нём есть с кем выпить кофе.' },
  solitude: { text: 'Тихий вечер помогает тебе восстановиться. Ты понимаешь, что хочешь знакомиться с городом в своём темпе, и записываешься на прогулку в выходные.' },
  project: { text: 'Проект растёт медленно и требует свободных вечеров. Зато вы с подругой учитесь новому, а привычный город открывается с неожиданной стороны.' },
  reflection: { text: 'Ты выделяешь время на себя и замечаешь, что больше всего скучаешь по творчеству. Первым шагом становятся занятия, которые ты давно откладывала.' },
};
  readonly sceneId = signal<SceneId | null>(null);
  readonly history = signal<{ scene: SceneId; label: string }[]>([]);

  constructor() {
    try {
      const saved = JSON.parse(localStorage.getItem('parallel-me-progress') ?? 'null');
      if (!Array.isArray(saved)) return;
      let scene: SceneId = 'decision';
      const history: { scene: SceneId; label: string }[] = [];
      for (const label of saved) {
        const choice: Choice | undefined = this.story[scene].choices?.find((item) => item.label === label);
        if (!choice) return;
        history.push({ scene, label: choice.label });
        scene = choice.next;
      }
      this.history.set(history);
      this.sceneId.set(scene);
    } catch {
      // Storage may be unavailable or contain invalid data.
    }
  }

  private save(): void {
    try {
      localStorage.setItem('parallel-me-progress', JSON.stringify(this.history().map((entry) => entry.label)));
    } catch {
      // The story remains playable if storage is unavailable.
    }
  }

  start(): void {
    this.history.set([]);
    this.sceneId.set('decision');
    this.save();
  }

  choose(scene: SceneId, choice: Choice): void {
    this.history.update((history) => [...history, { scene, label: choice.label }]);
    this.sceneId.set(choice.next);
    this.save();
  }

  back(): void {
    const history = this.history();
    const previous = history.at(-1);
    if (previous) {
      this.history.set(history.slice(0, -1));
      this.sceneId.set(previous.scene);
      this.save();
    }
  }
}
