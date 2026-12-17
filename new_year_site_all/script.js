// ✧ Новогодний сайт для котика: все интерактивности ✧
const $ = (selector) => document.querySelector(selector);

// Нежные декоративные снежинки на фоне
const snowLayer = $('.snow');
for (let i = 0; i < 42; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > .5 ? '❄' : '·';
  flake.style.left = Math.random() * 100 + '%';
  flake.style.animationDuration = (7 + Math.random() * 12) + 's';
  flake.style.animationDelay = (-Math.random() * 18) + 's';
  flake.style.fontSize = (8 + Math.random() * 13) + 'px';
  snowLayer.appendChild(flake);
}

// Обратный отсчёт до ближайшего 1 января
function updateCountdown() {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  $('#countdown').textContent = `${days} дней · ${hours} часов · ${minutes} минут`;
}
updateCountdown();
setInterval(updateCountdown, 60000);

// Универсальное всплывающее окошко
const modal = $('#modal');
function openModal(title, message, icon = '💌') {
  $('#modalTitle').textContent = title;
  $('#modalText').textContent = message;
  $('.modal-icon').textContent = icon;
  modal.classList.add('show');
}
function closeModal() { modal.classList.remove('show'); }
$('#closeModal').addEventListener('click', closeModal);
$('#modalOk').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

// Стартовая кнопка
$('#startBtn').addEventListener('click', () => {
  $('#surprises').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => openModal('Привет, котёнок!', 'Это маленькая страничка только для тебя. Твоя Хозяйка очень хотела подарить тебе немного новогоднего волшебства. Не забудь открыть подарочки ♡', '🐈'), 450);
});

// Подарочки — старые + дополнительные варианты текста
const gifts = {
  letter: { title: 'Письмо от Хозяйки', text: 'Мой сладкий, пусть в новом году у тебя будет побольше счастливых дней, спокойствия, удачи и причин улыбаться. Спасибо, что ты есть в моей жизни. Я очень-очень ценю тебя, любимый. С Новым годом! ♡', icon: '💌' },
  wish: { title: 'Твоё предсказание', text: 'В 2027 году тебя ждут неожиданные поводы для радости, уютные вечера, исполнение одного важного желания и много-много приятных моментов. А ещё — одна Хозяйка, которая продолжит называть тебя своим котёнком.', icon: '🔮' },
  secret: { title: 'Секретик', text: 'Секретное новогоднее задание: обнять свою Хозяйку (если она рядом), загадать желание и обязательно оставить себе кусочек праздничного торта. Ну а как иначе-то? ♡', icon: '🧸' }
};
document.querySelectorAll('.gift-card').forEach(button => {
  button.addEventListener('click', () => {
    const gift = gifts[button.dataset.gift];
    const reveal = $('#reveal');
    reveal.replaceChildren();
    const icon = document.createElement('div'); icon.className = 'reveal-sparkle'; icon.textContent = gift.icon;
    const title = document.createElement('strong'); title.textContent = gift.title;
    const text = document.createElement('p'); text.textContent = gift.text;
    reveal.append(icon, title, text);
    reveal.classList.remove('pop-in'); void reveal.offsetWidth; reveal.classList.add('pop-in');
    reveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});

// История с выбором и разными переходами
const storySteps = [
  { emoji: '🌙', title: 'Однажды зимним вечером...', text: 'Один особенный котик нашёл маленькое письмо от своей Хозяйки.', choices: [{ label: 'Открыть письмо ♡', next: 1 }] },
  { emoji: '💌', title: 'В письме было написано...', text: '«Ты делаешь обычные дни чуточку волшебнее. И я хочу, чтобы в новом году у тебя было много поводов быть счастливым».', choices: [{ label: 'Продолжить сказку', next: 2 }] },
  { emoji: '🎄', title: 'А потом случилось чудо', text: 'Ёлочка засияла, снег закружился, а котик загадал желание. Как думаешь, что он загадал?', choices: [{ label: 'Побольше уютных дней', next: 3 }, { label: 'Чтобы мы чаще улыбались', next: 3 }, { label: 'Секретное желание 🤫', next: 3 }] },
  { emoji: '✨', title: 'И желание обязательно найдёт путь', text: 'Пусть впереди будет много добрых моментов, смешных историй и маленьких чудес. А Хозяйка будет рядом со своей любовью и поддержкой. Конец? Нет, только начало ♡', choices: [{ label: 'Прочитать ещё раз', next: 0 }, { label: 'К финальному чуду ❄', next: 'final' }] }
];
function renderStory(index) {
  const step = storySteps[index];
  $('#storyEmoji').textContent = step.emoji; $('#storyTitle').textContent = step.title; $('#storyText').textContent = step.text;
  const actions = $('#storyActions'); actions.replaceChildren();
  step.choices.forEach(choice => {
    const button = document.createElement('button'); button.className = 'primary-btn'; button.textContent = choice.label;
    button.addEventListener('click', () => {
      if (choice.next === 'final') { $('#finalSection').scrollIntoView({ behavior: 'smooth' }); openModal('Сказка продолжается ♡', 'Самое главное чудо — это все добрые моменты, которые ещё впереди. С Новым годом, мой котик!', '✨'); }
      else renderStory(choice.next);
    });
    actions.appendChild(button);
  });
}
$('#storyNext').addEventListener('click', () => renderStory(1));

// Секретный котик: кнопка лапки видна ненавязчиво
$('#hiddenCat').addEventListener('click', () => {
  openModal('Ты нашёл секретного котика!', 'Мяу! Это тайное послание только для тебя: ты очень дорог своей Хозяйке. Пусть в новом году у тебя будет миллион поводов улыбаться ♡', '🐾');
  $('#hiddenCat').classList.add('found');
});

// Мини-квест из трёх шагов
const questSteps = [
  { emoji: '🔎', title: 'Найди секретного котика', text: 'Он спрятался где-то на этой страничке. Подсказка: ищи маленькую лапку.', hint: 'Посмотри в правый нижний угол экрана — там маленькая кнопка с лапкой.', action: 'Открыть котика', run: () => $('#hiddenCat').click() },
  { emoji: '🎁', title: 'Открой один подарок', text: 'Выбери любую коробочку в разделе сюрпризов и прочитай, что внутри.', hint: 'Подарки находятся выше, в разделе «Выбери свой подарок».', action: 'Перейти к подаркам', run: () => $('#surprises').scrollIntoView({ behavior: 'smooth' }) },
  { emoji: '🌟', title: 'Загадай желание', text: 'Закрой глаза на секунду, загадай что-нибудь хорошее и нажми кнопку завершения.', hint: 'Желание не обязательно рассказывать вслух — пусть будет секретным.', action: 'Завершить квест ♡', run: () => openModal('Квест пройден!', 'Ты собрал все маленькие чудеса. Пусть загаданное желание принесёт тебе радость в 2027 году. Ну а как иначе-то? ♡', '🌟') }
];
let questIndex = 0;
let giftTaskClicked = false;
function updateQuest() {
  const step = questSteps[Math.min(questIndex, 2)];
  $('#questProgressText').textContent = questIndex >= 3 ? 'Все задания выполнены!' : `Задание ${questIndex + 1} из ${questSteps.length}`;
  $('#questProgressBar').style.width = `${Math.min(100, (questIndex / questSteps.length) * 100)}%`;
  $('#questEmoji').textContent = questIndex >= 3 ? '🏆' : step.emoji;
  $('#questTitle').textContent = questIndex >= 3 ? 'Квест пройден!' : step.title;
  $('#questText').textContent = questIndex >= 3 ? 'Ты открыл все маленькие секреты. С Новым годом, котик!' : step.text;
  $('#questHintBtn').textContent = questIndex === 0 ? 'Подсказка' : questIndex === 1 ? (giftTaskClicked ? 'Подарок открыт — продолжить' : 'Перейти к подаркам') : questIndex === 2 ? 'Завершить квест ♡' : 'Пройти ещё раз';
}
$('#questHintBtn').addEventListener('click', () => {
  if (questIndex === 0) {
    openModal('Подсказка квеста', questSteps[0].hint, '🔎');
  } else if (questIndex === 1) {
    if (!giftTaskClicked) {
      $('#surprises').scrollIntoView({ behavior: 'smooth' });
      giftTaskClicked = true;
      $('#questFeedback').textContent = 'Выбери любой подарок выше, а затем вернись сюда ♡';
      updateQuest();
    } else {
      questIndex = 2; updateQuest();
      $('#questFeedback').textContent = 'Второе задание выполнено!';
    }
  } else if (questIndex === 2) {
    openModal('Квест пройден!', 'Ты собрал все маленькие чудеса. Пусть загаданное желание принесёт тебе радость в 2027 году. Ну а как иначе-то? ♡', '🌟');
    questIndex = 3; updateQuest();
    $('#questFeedback').textContent = 'Все задания выполнены!';
  } else {
    questIndex = 0; giftTaskClicked = false; updateQuest();
    $('#questFeedback').textContent = '';
  }
});
function completeFirstQuest() {
  if (questIndex !== 0) return;
  questIndex = 1; updateQuest(); $('#questFeedback').textContent = 'Первое задание выполнено! Котик найден ♡';
}
$('#hiddenCat').addEventListener('click', completeFirstQuest);
updateQuest();

// Предсказания — случайный вариант без повторения подряд
const fortunes = [
  'В 2027 году тебя ждёт приятная неожиданность, которая заставит улыбнуться в самый обычный день.',
  'Одно из твоих желаний начнёт сбываться тогда, когда ты меньше всего этого ожидаешь.',
  'Год принесёт новые впечатления, уютные вечера и много поводов гордиться собой.',
  'Тебя ждёт маленькое приключение, которое станет тёплым воспоминанием.',
  'В новом году рядом будут люди, с которыми можно быть собой и смеяться до слёз.',
  'Скоро появится возможность попробовать что-то новое — и она окажется удачной.',
  'Твоё секретное желание услышано новогодней магией. Береги мечту и верь в хорошее ♡'
];
let lastFortune = -1;
$('#fortuneBtn').addEventListener('click', () => {
  let index; do { index = Math.floor(Math.random() * fortunes.length); } while (index === lastFortune && fortunes.length > 1);
  lastFortune = index; $('#fortuneResult').textContent = fortunes[index];
  $('#fortuneResult').classList.remove('pop-in'); void $('#fortuneResult').offsetWidth; $('#fortuneResult').classList.add('pop-in');
  sparkleBurst(16);
});

// Финальное снежное чудо: снежинки, сердечки и сияние
function sparkleBurst(amount = 36) {
  const symbols = ['❄', '✧', '♡', '✦', '✧'];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement('span'); bit.className = 'flake burst-flake';
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.left = Math.random() * 100 + 'vw'; bit.style.animationDuration = (3 + Math.random() * 4) + 's';
    bit.style.fontSize = (12 + Math.random() * 18) + 'px'; bit.style.animationDelay = (Math.random() * .7) + 's';
    document.body.appendChild(bit); setTimeout(() => bit.remove(), 8000);
  }
}
$('#confettiBtn').addEventListener('click', () => {
  startSnow(); sparkleBurst(65);
  openModal('Снежное чудо!', 'Пусть этот год будет наполнен теплом, радостью и маленькими чудесами. С праздником, любимый! ♡', '❄️');
});
$('#finalSecretBtn').addEventListener('click', () => openModal('Самое последнее послание', 'Если ты дочитал до сюда, знай: эта страничка создана с огромной нежностью именно для тебя. Спасибо за наши словечки, смех, моменты и планы. Я хочу, чтобы новый год был к тебе добрым. Твоя Хозяйка ♡', '💗'));

// Красивый снежок на canvas — запускается по кнопке финального чуда
const snowCanvas = $('#snowCanvas');
const snowCtx = snowCanvas.getContext('2d');
let snowflakes = [], snowAnimation = null, snowTime = 0;
const snowReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function createSnowflake(randomY = true) {
  const depth = Math.random();
  return { x: Math.random() * window.innerWidth, y: randomY ? Math.random() * window.innerHeight : -20, size: 1.2 + depth * 5, speed: 0.4 + depth * 1.8, drift: 0.3 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2, opacity: 0.25 + depth * 0.65, blur: depth < .35 ? 1.5 : 0, rotation: Math.random() * Math.PI, rotationSpeed: (Math.random() - .5) * .015 };
}
function resizeSnow() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  snowCanvas.width = window.innerWidth * dpr; snowCanvas.height = window.innerHeight * dpr;
  snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeSnow(); window.addEventListener('resize', resizeSnow);
function drawSnowflake(flake) {
  const ctx = snowCtx, size = flake.size; ctx.save(); ctx.translate(flake.x, flake.y); ctx.rotate(flake.rotation);
  ctx.globalAlpha = flake.opacity; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = Math.max(.6, size * .22); ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(255,255,255,.8)'; ctx.shadowBlur = size * 1.5;
  if (flake.blur) ctx.filter = `blur(${flake.blur}px)`;
  for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -size); ctx.moveTo(0, -size * .45); ctx.lineTo(-size * .25, -size * .7); ctx.moveTo(0, -size * .45); ctx.lineTo(size * .25, -size * .7); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, size * .16, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function animateSnow() {
  snowTime += .016; snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const flake of snowflakes) {
    flake.y += flake.speed; flake.x += Math.sin(snowTime * flake.drift + flake.phase) * .45; flake.rotation += flake.rotationSpeed;
    if (flake.y > window.innerHeight + 20) Object.assign(flake, createSnowflake(false));
    if (flake.x < -20) flake.x = window.innerWidth + 20; if (flake.x > window.innerWidth + 20) flake.x = -20;
    drawSnowflake(flake);
  }
  snowAnimation = requestAnimationFrame(animateSnow);
}
function startSnow() {
  if (snowReducedMotion) return;
  snowCanvas.classList.add('snow-active'); if (snowAnimation) return;
  snowflakes = []; const count = Math.min(140, Math.floor(window.innerWidth / 8));
  for (let i = 0; i < count; i++) snowflakes.push(createSnowflake(true)); animateSnow();
}
function stopSnow() {
  snowCanvas.classList.remove('snow-active'); if (snowAnimation) { cancelAnimationFrame(snowAnimation); snowAnimation = null; }
  snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
}
let snowEnabled = false;
$('#snowToggleBtn').addEventListener('click', () => {
  snowEnabled = !snowEnabled;
  if (snowEnabled) { startSnow(); $('#snowToggleBtn').textContent = 'Выключить красивый снег'; }
  else { stopSnow(); $('#snowToggleBtn').textContent = 'Включить красивый снег'; }
});

// Небольшое украшение: при клике на котика на главной — тоже секрет
$('.cat-badge').addEventListener('click', () => openModal('Мяу-мяу ♡', 'Этот котик передаёт тебе самое тёплое новогоднее мурчание от Хозяйки.', '🐱'));
// Музыкальный плеер Space Song
const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = '||';
        } catch (error) {
            openModal(
                'Музыка не загрузилась',
                'Проверь, что файл space-song.mp3 лежит рядом с index.html.',
                '🎵'
            );
        }
    } else {
        music.pause();
        musicBtn.textContent = '▶';
    }
});