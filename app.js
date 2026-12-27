const story = {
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

const content = document.querySelector('#story-content');
const history = [];

function showScene(id) {
  const scene = story[id];
  const paragraph = document.createElement('p');
  paragraph.textContent = scene.text;
  content.replaceChildren(paragraph);

  if (history.length) {
    const summary = document.createElement('div');
    summary.className = 'story-history';
    const heading = document.createElement('h3');
    heading.textContent = 'Твой путь';
    const list = document.createElement('ol');
    for (const entry of history) {
      const item = document.createElement('li');
      item.textContent = entry.label;
      list.append(item);
    }
    summary.append(heading, list);
    content.append(summary);
  }

  if (scene.choices) {
    for (const choice of scene.choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.label;
      button.addEventListener('click', () => {
        history.push({ scene: id, label: choice.label });
        showScene(choice.next);
      });
      content.append(button);
    }
  } else {
    const restart = document.createElement('button');
    restart.type = 'button';
    restart.textContent = 'Начать заново';
    restart.addEventListener('click', () => {
      history.length = 0;
      showScene('decision');
    });
    content.append(restart);
  }

  if (history.length) {
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'back-button';
    back.textContent = '← Вернуться к предыдущему выбору';
    back.addEventListener('click', () => showScene(history.pop().scene));
    content.append(back);
  }
}

document.querySelector('#start-story').addEventListener('click', () => showScene('decision'));
