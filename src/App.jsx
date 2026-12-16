import React, { useState, useEffect, useRef } from 'react';

// =================================================================
//  ✏️ 여기만 채우면 됩니다 — 단원별 표현 + 이미지
// -----------------------------------------------------------------
//  3학년 6~9단원 주요표현 (Meet My Friends : https://z2x3c4v5.github.io/3rd_6th_8th_Project/)
//   · 6단원 Can you ~?        : Can you swim? / Yes, I can. / No, I can't.
//   · 7단원 What's in my bag? : Do you have a pen? / Yes, I do. I have a pen.
//                                                   / No, I don't. I don't have a pen.
//   · 8단원 기분 · 나이        : How are you today? / I'm happy.
//                               How old are you? / I'm ten years old. · Happy birthday!
//   · 9단원 What color is it? : What color is it? / It's red. / It's black. I like black.
//  - 8단원 얼굴 그림 = Meet My Friends 의 AI 친구 그림(Canva), 7·9단원 새 그림 = Canva AI 로 생성
//  - 한 단원에 여러 문장을 넣어두면, 게임을 시작할 때마다 필요한 개수만큼 무작위로 뽑아 배치합니다.
//  - image: images/파일명 (앞에 / 없이 — GitHub Pages 하위 주소에서도 열리도록) (public/images, Canva 로 만든 그림)
//  - emoji: 그림을 불러오지 못할 때 대신 보여줄 이모지
//  - 그림 속 표정(👍 웃음 / ❌ 못 함·없음)을 보고 Yes / No 대답을 고릅니다.
// =================================================================
const UNIT_POOLS = {
  '6단원': [
    { emoji: '🏊', image: 'images/u6_01_swim_yes.png', question: 'Can you swim?', answer: 'Yes, I can.', ko: '너는 수영할 수 있니? / 응, 할 수 있어.' },
    { emoji: '⛸️', image: 'images/u6_02_skate_no.png', question: 'Can you skate?', answer: "No, I can't.", ko: '너는 스케이트를 탈 수 있니? / 아니, 못 해.' },
    { emoji: '⛷️', image: 'images/u6_03_ski_yes.png', question: 'Can you ski?', answer: 'Yes, I can.', ko: '너는 스키를 탈 수 있니? / 응, 할 수 있어.' },
    { emoji: '💃', image: 'images/u6_04_dance_yes.png', question: 'Can you dance?', answer: 'Yes, I can.', ko: '너는 춤출 수 있니? / 응, 할 수 있어.' },
    { emoji: '🍳', image: 'images/u6_05_cook_no.png', question: 'Can you cook?', answer: "No, I can't.", ko: '너는 요리할 수 있니? / 아니, 못 해.' },
    { emoji: '⚽', image: 'images/u6_06_soccer_yes.png', question: 'Can you play soccer?', answer: 'Yes, I can.', ko: '너는 축구를 할 수 있니? / 응, 할 수 있어.' },
    { emoji: '🚲', image: 'images/u6_07_bike_no.png', question: 'Can you ride a bike?', answer: "No, I can't.", ko: '너는 자전거를 탈 수 있니? / 아니, 못 해.' },
    { emoji: '🎹', image: 'images/u6_08_piano_yes.png', question: 'Can you play the piano?', answer: 'Yes, I can.', ko: '너는 피아노를 칠 수 있니? / 응, 할 수 있어.' },
    { emoji: '🪢', image: 'images/u6_09_jumprope_no.png', question: 'Can you jump rope?', answer: "No, I can't.", ko: '너는 줄넘기를 할 수 있니? / 아니, 못 해.' },
    { emoji: '🎤', image: 'images/u6_10_sing_yes.png', question: 'Can you sing?', answer: 'Yes, I can.', ko: '너는 노래할 수 있니? / 응, 할 수 있어.' },
  ],
  '7단원': [
    { emoji: '🖊️', image: 'images/u7_01_pen_yes.png', question: 'Do you have a pen?', answer: 'Yes, I do. I have a pen.', ko: '너는 펜을 가지고 있니? / 응, 있어. 나는 펜을 가지고 있어.' },
    { emoji: '📏', image: 'images/u7_11_ruler_yes.png', question: 'Do you have a ruler?', answer: 'Yes, I do. I have a ruler.', ko: '너는 자를 가지고 있니? / 응, 있어. 나는 자를 가지고 있어.' },
    { emoji: '🍱', image: 'images/u7_12_lunchbox_no.png', question: 'Do you have a lunch box?', answer: "No, I don't. I don't have a lunch box.", ko: '너는 도시락을 가지고 있니? / 아니, 없어. 나는 도시락이 없어.' },
    { emoji: '🟢', image: 'images/u7_13_slime_yes.png', question: 'Do you have a slime?', answer: 'Yes, I do. I have a slime.', ko: '너는 슬라임을 가지고 있니? / 응, 있어. 나는 슬라임을 가지고 있어.' },
    { emoji: '🧽', image: 'images/u7_03_eraser_yes.png', question: 'Do you have an eraser?', answer: 'Yes, I do. I have an eraser.', ko: '너는 지우개를 가지고 있니? / 응, 있어. 나는 지우개를 가지고 있어.' },
    { emoji: '📓', image: 'images/u7_04_notebook_no.png', question: 'Do you have a notebook?', answer: "No, I don't. I don't have a notebook.", ko: '너는 공책을 가지고 있니? / 아니, 없어. 나는 공책이 없어.' },
    { emoji: '🖍️', image: 'images/u7_05_crayon_yes.png', question: 'Do you have a crayon?', answer: 'Yes, I do. I have a crayon.', ko: '너는 크레용을 가지고 있니? / 응, 있어. 나는 크레용을 가지고 있어.' },
    { emoji: '✏️', image: 'images/u7_06_pencil_no.png', question: 'Do you have a pencil?', answer: "No, I don't. I don't have a pencil.", ko: '너는 연필을 가지고 있니? / 아니, 없어. 나는 연필이 없어.' },
    { emoji: '📕', image: 'images/u7_07_book_yes.png', question: 'Do you have a book?', answer: 'Yes, I do. I have a book.', ko: '너는 책을 가지고 있니? / 응, 있어. 나는 책을 가지고 있어.' },
    { emoji: '☂️', image: 'images/u7_08_umbrella_no.png', question: 'Do you have an umbrella?', answer: "No, I don't. I don't have an umbrella.", ko: '너는 우산을 가지고 있니? / 아니, 없어. 나는 우산이 없어.' },
    { emoji: '🍎', image: 'images/u7_09_apple_yes.png', question: 'Do you have an apple?', answer: 'Yes, I do. I have an apple.', ko: '너는 사과를 가지고 있니? / 응, 있어. 나는 사과를 가지고 있어.' },
    { emoji: '🧸', image: 'images/u7_10_teddybear_no.png', question: 'Do you have a teddy bear?', answer: "No, I don't. I don't have a teddy bear.", ko: '너는 곰 인형을 가지고 있니? / 아니, 없어. 나는 곰 인형이 없어.' },
  ],
  '8단원': [
    { emoji: '😄', image: 'images/u8_01_happy.png', question: 'How are you today?', answer: "I'm happy.", ko: '오늘 기분이 어때? / 나는 행복해.' },
    { emoji: '😢', image: 'images/u8_02_sad.png', question: 'How are you today?', answer: "I'm sad.", ko: '오늘 기분이 어때? / 나는 슬퍼.' },
    { emoji: '😠', image: 'images/u8_03_angry.png', question: 'How are you today?', answer: "I'm angry.", ko: '오늘 기분이 어때? / 나는 화가 나.' },
    { emoji: '🤤', image: 'images/u8_04_hungry.png', question: 'How are you today?', answer: "I'm hungry.", ko: '오늘 기분이 어때? / 나는 배가 고파.' },
    { emoji: '😪', image: 'images/u8_05_tired.png', question: 'How are you today?', answer: "I'm tired.", ko: '오늘 기분이 어때? / 나는 피곤해.' },
    { emoji: '8️⃣', image: 'images/u8_06_eight.png', question: 'How old are you?', answer: "I'm eight years old.", ko: '너는 몇 살이니? / 나는 여덟 살이야.' },
    { emoji: '9️⃣', image: 'images/u8_07_nine.png', question: 'How old are you?', answer: "I'm nine years old.", ko: '너는 몇 살이니? / 나는 아홉 살이야.' },
    { emoji: '🔟', image: 'images/u8_08_ten.png', question: 'How old are you?', answer: "I'm ten years old.", ko: '너는 몇 살이니? / 나는 열 살이야.' },
    { emoji: '🎂', image: 'images/u8_09_eleven.png', question: 'How old are you?', answer: "I'm eleven years old.", ko: '너는 몇 살이니? / 나는 열한 살이야.' },
    { emoji: '🎉', image: 'images/u8_10_twelve.png', question: 'How old are you?', answer: "I'm twelve years old.", ko: '너는 몇 살이니? / 나는 열두 살이야.' },
    { emoji: '🎂', image: 'images/u8_11_birthday.png', question: 'Happy birthday!', answer: 'Thank you.', ko: '생일 축하해! / 고마워.' },
  ],
  '9단원': [
    { emoji: '🔴', image: 'images/u9_01_red.png', question: 'What color is it?', answer: "It's red.", ko: '그것은 무슨 색이니? / 빨간색이야.' },
    { emoji: '🔵', image: 'images/u9_02_blue.png', question: 'What color is it?', answer: "It's blue.", ko: '그것은 무슨 색이니? / 파란색이야.' },
    { emoji: '⚫', image: 'images/u9_03_black_like.png', question: 'What color is it?', answer: "It's black. I like black.", ko: '그것은 무슨 색이니? / 검은색이야. 나는 검은색을 좋아해.' },
    { emoji: '🟠', image: 'images/u9_04_orange_like.png', question: 'What color is it?', answer: "It's orange. I like orange.", ko: '그것은 무슨 색이니? / 주황색이야. 나는 주황색을 좋아해.' },
    { emoji: '⚪', image: 'images/u9_05_white.png', question: 'What color is it?', answer: "It's white.", ko: '그것은 무슨 색이니? / 하얀색이야.' },
    { emoji: '🟡', image: 'images/u9_06_yellow.png', question: 'What color is it?', answer: "It's yellow.", ko: '그것은 무슨 색이니? / 노란색이야.' },
    { emoji: '🟢', image: 'images/u9_07_green_like.png', question: 'What color is it?', answer: "It's green. I like green.", ko: '그것은 무슨 색이니? / 초록색이야. 나는 초록색을 좋아해.' },
    { emoji: '🟣', image: 'images/u9_08_purple_like.png', question: 'What color is it?', answer: "It's purple. I like purple.", ko: '그것은 무슨 색이니? / 보라색이야. 나는 보라색을 좋아해.' },
  ],
};

// AI 친구 말 그림 (Meet My Friends 의 Canva 친구 그림)
const AI_FRIEND_IMG = 'images/ai_friend.png';

const ALL_UNITS = ['6단원', '7단원', '8단원', '9단원'];

// 별 스티커 전체 집계용: 모든 단원의 표현 개수 합계
const TOTAL_EXPRESSIONS = Object.values(UNIT_POOLS).reduce((s, p) => s + p.length, 0);

// 표현마다 고유 키(이미지 경로) — 별 스티커 저장/조회에 사용
const exprKey = (cell) => cell.image || `${cell.unit || ''}:${cell.answer}`;

// 사다리(→ 앞으로 점프) / 미끄럼틀(→ 뒤로 미끄러짐) — 칸 번호
//  · 사다리 칸에 멈추면 적힌 칸으로 쭉 올라가고, 미끄럼틀 칸에 멈추면 적힌 칸으로 내려가요.
//  · 보드 위에 선을 긋지 않고, 사다리·미끄럼틀을 그림이 있는 '특별 칸'으로 만들었어요.
//  · 바로 위/아래 줄의 칸과 이어져 있어요. 찬스칸(11·14·18·26)·START·FINISH 와는 겹치지 않아요.
const LADDERS = { 1: 10, 13: 22, 27: 32 };
const SLIDES = { 8: 3, 28: 19, 34: 25 };
const LADDER_IMG = 'images/ladder.png';
// 친구 대결에서 고를 수 있는 말 캐릭터
const TOKEN_CHOICES = ['👦', '👧', '🐰', '🐻', '🐱', '🐶', '🦊', '🐼', '🐸', '🦁', '🦄', '🐧'];
const SLIDE_IMG = 'images/slide.png';
// 잡혔을 때 뒤로 가는 칸 수
const CATCH_BACK = 3;

// 보드 배치 틀: START + 그림칸 24 + 찬스칸 4 + 사다리 3 + 미끄럼틀 3 + FINISH = 36칸 (6×6)
const BOARD_SIZE = 36;
const ACTION_CELLS_BY_KIND = {
  forward2: { action: 'forward2', label: '앞으로\n2칸 🚀' },
  rest: { action: 'rest', label: '한 번\n쉬기 💤' },
  back2: { action: 'back2', label: '뒤로\n2칸 🍌' },
};
const ACTION_CELLS = {
  11: { action: 'forward2', label: '앞으로\n2칸 🚀' },
  14: { action: 'rest', label: '한 번\n쉬기 💤' },
  18: { action: 'back2', label: '뒤로\n2칸 🍌' },
  26: { action: 'forward2', label: '앞으로\n2칸 🚀' },
};
const BOARD_LAYOUT = Array.from({ length: BOARD_SIZE }, (_, i) => {
  if (i === 0) return { type: 'start', label: 'START' };
  if (i === BOARD_SIZE - 1) return { type: 'finish', label: 'FINISH' };
  if (ACTION_CELLS[i]) return { type: 'action', ...ACTION_CELLS[i] };
  if (LADDERS[i] !== undefined) return { type: 'ladder', to: LADDERS[i] };
  if (SLIDES[i] !== undefined) return { type: 'slide', to: SLIDES[i] };
  return { type: 'content' };
});

const CONTENT_SLOTS = BOARD_LAYOUT.filter((c) => c.type === 'content').length; // 24

// 🎲 보드 랜덤: 사다리·미끄럼틀·찬스칸 자리도 새로 정해요 (칸 수는 같아요: 그림칸 24)
//  · 사다리는 5~10칸 위로, 미끄럼틀은 5~10칸 아래로
//  · 특별 칸끼리 바로 옆에 붙지 않고, 도착 칸은 항상 그림칸이에요
const makeRandomLayout = (rand) => {
  const last = BOARD_SIZE - 1;
  const ri = (a, b) => a + Math.floor(rand() * (b - a + 1));
  for (let attempt = 0; attempt < 400; attempt++) {
    const sp = {};
    const reserved = new Set();
    const freeAt = (i) => i > 0 && i < last && !sp[i] && !reserved.has(i) && !sp[i - 1] && !sp[i + 1];
    const destOk = (d) => d > 0 && d < last && !sp[d];
    const put = (lo, hi, make) => {
      for (let k = 0; k < 60; k++) {
        const i = ri(lo, hi);
        if (!freeAt(i)) continue;
        const cell = make(i);
        if (cell.dest !== undefined && (!destOk(cell.dest) || reserved.has(i))) continue;
        sp[i] = cell.layout;
        if (cell.dest !== undefined) reserved.add(cell.dest);
        return true;
      }
      return false;
    };
    const ladder = (i) => { const d = i + ri(5, 10); return { dest: d, layout: { type: 'ladder', to: d } }; };
    const slide = (i) => { const d = i - ri(5, 10); return { dest: d, layout: { type: 'slide', to: d } }; };
    const act = (a) => () => ({ dest: undefined, layout: { type: 'action', ...ACTION_CELLS_BY_KIND[a] } });
    const ok =
      put(1, 10, ladder) && put(11, 20, ladder) && put(18, 27, ladder) &&
      put(8, 18, slide) && put(19, 28, slide) && put(26, 34, slide) &&
      put(3, 17, act('forward2')) && put(18, 31, act('forward2')) && put(5, 25, act('rest')) && put(8, 32, act('back2'));
    if (!ok) continue;
    // 도착 칸이 나중에 특별 칸이 되지 않았는지 다시 확인
    if ([...reserved].some((d) => sp[d])) continue;
    return Array.from({ length: BOARD_SIZE }, (_, i) => {
      if (i === 0) return { type: 'start', label: 'START' };
      if (i === last) return { type: 'finish', label: 'FINISH' };
      return sp[i] || { type: 'content' };
    });
  }
  return BOARD_LAYOUT;
};

// 단원별 배지(글자) 색 — 파스텔 계열
const UNIT_COLORS = {
  '6단원': 'text-rose-700 bg-rose-50 border-rose-300',
  '7단원': 'text-amber-700 bg-amber-50 border-amber-300',
  '8단원': 'text-emerald-700 bg-emerald-50 border-emerald-300',
  '9단원': 'text-sky-700 bg-sky-50 border-sky-300',
};

// 단원별 칸 배경(파스텔 채색)
const UNIT_CELL = {
  '6단원': 'bg-rose-100 border-rose-300 shadow-[0_6px_0_0_#fda4af]',
  '7단원': 'bg-amber-100 border-amber-300 shadow-[0_6px_0_0_#fcd34d]',
  '8단원': 'bg-emerald-100 border-emerald-300 shadow-[0_6px_0_0_#6ee7b7]',
  '9단원': 'bg-sky-100 border-sky-300 shadow-[0_6px_0_0_#7dd3fc]',
};

// 로비 단원 토글 버튼 색
const UNIT_TOGGLE_ON = {
  '6단원': 'bg-rose-500 border-rose-600 text-white',
  '7단원': 'bg-amber-500 border-amber-600 text-white',
  '8단원': 'bg-emerald-500 border-emerald-600 text-white',
  '9단원': 'bg-sky-500 border-sky-600 text-white',
};

// --- 고정 순서용 난수 -------------------------------------------------
// 학생들이 언제 접속해도 보드의 그림 순서가 똑같도록, Math.random 대신
// "씨앗(seed)"이 정해진 난수를 씁니다. 같은 단원 조합이면 항상 같은 배치가 나와요.
// (배치를 바꾸고 싶으면 BOARD_SEED 숫자만 바꾸면 됩니다)
const BOARD_SEED = 2026;
const seededRandom = (seed) => {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};
const seedFor = (units) =>
  [...units.join('|')].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, BOARD_SEED);

const shuffle = (arr, rand = Math.random) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// 한 단원에서 n개를 뽑는다. 표현이 n개보다 많으면 n개를 뽑고,
// 적으면 모든 표현을 한 번씩 쓴 뒤 반복해 n개를 채운다(복습 반복 효과).
const pickForUnit = (pool, n, rand) => {
  if (n <= 0 || pool.length === 0) return [];
  const result = shuffle(pool, rand);
  while (result.length < n) {
    result.push(pool[Math.floor(rand() * pool.length)]);
  }
  return shuffle(result.slice(0, n), rand);
};

// 선택한 단원들로 24개 그림칸을 자동 균등 배분해 보드를 생성
//  - 4개=단원당 6칸, 3개=8칸, 2개=12칸
//  - seed 가 없으면 늘 같은 기본 보드, seed 가 있으면 그림·순서·특별 칸 자리까지 모두 새로 (🎲 보드 랜덤)
const buildBoard = (selectedUnits, seed = null) => {
  const units = (selectedUnits && selectedUnits.length ? selectedUnits : ALL_UNITS).filter(
    (u) => UNIT_POOLS[u],
  );
  const n = units.length;
  const rand = seededRandom(seed === null ? seedFor(units) : (seedFor(units) ^ seed) >>> 0);
  const layoutTpl = seed === null ? BOARD_LAYOUT : makeRandomLayout(rand);
  const base = Math.floor(CONTENT_SLOTS / n);
  let remainder = CONTENT_SLOTS - base * n;

  const picked = [];
  units.forEach((unit) => {
    const count = base + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder--;
    pickForUnit(UNIT_POOLS[unit], count, rand).forEach((item) => picked.push({ ...item, unit }));
  });
  const contentQueue = shuffle(picked, rand);

  let qi = 0;
  return layoutTpl.map((layout, id) => {
    if (layout.type === 'content') {
      const c = contentQueue[qi++] || { unit: '', question: '', answer: '' };
      return { id, type: 'normal', ...c };
    }
    return { id, ...layout };
  });
};

const RPS_EMOJI = { rock: '✊', paper: '🖐️', scissors: '✌️' };

// --- 음성 정답 인식(너그러운 매칭) ---------------------------------
// 학생이 문장을 살짝 다르게 말해도 정답으로 인정합니다.
//  · 관사/대명사 등 기능어(the, a, I, my ...)는 무시
//  · 서수/날짜 표기를 숫자로 통일 (first/1st → 1, fifteenth/15th → 15)
//  · 핵심 단어가 모두 들어 있으면 정답 (단, 숫자는 정확히 일치해야 함)
const ORDINAL_WORDS = {
  first: '1', second: '2', third: '3', fourth: '4', fifth: '5', sixth: '6',
  seventh: '7', eighth: '8', ninth: '9', tenth: '10', eleventh: '11', twelfth: '12',
  thirteenth: '13', fourteenth: '14', fifteenth: '15', sixteenth: '16', seventeenth: '17',
  eighteenth: '18', nineteenth: '19', twentieth: '20', twentyfirst: '21', twentysecond: '22',
  twentythird: '23', thirtieth: '30', thirtyfirst: '31',
  // 8단원 나이: 'ten' 과 '10' 을 같은 것으로 인식
  eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
};

const STOPWORDS = new Set([
  'the', 'a', 'an', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'i', 'im', 'my', 'me',
  'mine', 'on', 'it', 'its', 'in', 'of', 'to', 'you', 'your', 'and', 'can', 'do', 'does',
  'did', 'go', 'goes', 'got', 'get', 'have', 'has', 'had', 'will', 'at', 'for', 'with',
  'because', 'this', 'that', 'so', 'very',
]);

const normWord = (w) => {
  const s = w.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!s) return '';
  const m = s.match(/^(\d+)(st|nd|rd|th)$/);
  if (m) return m[1];
  return ORDINAL_WORDS[s] || s;
};

const tokenize = (str) => str.replace(/['’`]/g, '').split(/[^a-zA-Z0-9]+/).map(normWord).filter(Boolean);

const contentTokens = (str) => [...new Set(tokenize(str).filter((t) => !STOPWORDS.has(t)))];

// 두 단어의 편집 거리(발음 오인식·오타 허용용)
const lev = (a, b) => {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[n];
};

// 정답의 핵심 단어 하나가 학생 발화에 (대략) 들어 있는지 판정
const tokenMatches = (tok, spokenToks, spokenConcat) => {
  if (/^\d+$/.test(tok)) return spokenToks.includes(tok); // 숫자(학년·날짜)는 정확히 일치
  if (spokenConcat.includes(tok)) return true;
  return spokenToks.some((st) => {
    if (st.length >= 3 && (tok.startsWith(st) || st.startsWith(tok))) return true;
    const thr = tok.length <= 5 ? 1 : 2; // 짧은 단어는 1글자, 긴 단어는 2글자까지 차이 허용
    return lev(st, tok) <= thr;
  });
};

// 여러 인식 후보를 모두 합쳐서 정답 핵심 단어가 충분히 들어 있으면 통과
//  · 숫자(학년·날짜)는 모두 정확히 일치해야 함
//  · 나머지 핵심 단어는 75% 이상 맞으면 통과(발음/오인식 한두 개는 허용)
//  · lenient=true(연습 팝업): 조금 더 너그럽게(핵심 단어 60% 이상). 숫자는 여전히 정확히.
const matchAggregate = (transcripts, required, lenient = false) => {
  let spokenToks = [];
  transcripts.forEach((t) => { spokenToks = spokenToks.concat(tokenize(t)); });
  const spokenConcat = spokenToks.join('');
  const nums = required.filter((t) => /^\d+$/.test(t));
  const words = required.filter((t) => !/^\d+$/.test(t));
  if (!nums.every((t) => tokenMatches(t, spokenToks, spokenConcat))) return false;
  if (words.length === 0) return true;
  const hit = words.filter((t) => tokenMatches(t, spokenToks, spokenConcat)).length;
  return hit >= Math.ceil(words.length * (lenient ? 0.6 : 0.75));
};

// 정확도(%) 계산 — 칸별 녹음의 막대/숫자 표시에 사용 (게임과 동일한 매칭 로직)
const computeAccuracy = (transcripts, required) => {
  if (!required.length) return 0;
  let spokenToks = [];
  transcripts.forEach((t) => { spokenToks = spokenToks.concat(tokenize(t)); });
  const spokenConcat = spokenToks.join('');
  const hit = required.filter((tok) => tokenMatches(tok, spokenToks, spokenConcat)).length;
  return Math.round((hit / required.length) * 100);
};

function CellImage({ src, alt, className, fallbackClass, fallbackEmoji = '💬' }) {
  const [err, setErr] = useState(false);
  if (!src || err) {
    return (
      <div className={`${fallbackClass} flex items-center justify-center`}>{fallbackEmoji}</div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setErr(true)} />;
}

// 문장을 단어 단위로 쪼개, 단어를 누르면 그 단어만 읽어주도록 렌더링
function ClickableWords({ text, onWord }) {
  return (
    <>
      {text.split(/(\s+)/).map((seg, i) => {
        if (seg === '' || /^\s+$/.test(seg)) return <span key={i}>{seg}</span>;
        const clean = seg.replace(/[^A-Za-z0-9'’]/g, '');
        return (
          <span
            key={i}
            onClick={(e) => { e.stopPropagation(); if (clean) onWord(clean); }}
            className="cursor-pointer rounded px-0.5 hover:bg-yellow-200 transition-colors"
            title="클릭하면 이 단어를 들려줘요"
          >
            {seg}
          </span>
        );
      })}
    </>
  );
}

// 대답 문장에서 핵심 단어(기능어 제외)를 빈칸으로 만들기 위한 분해
const parseForBlanks = (answer) => {
  const segs = [];
  let blankIdx = 0;
  answer.split(/(\s+)/).forEach((seg) => {
    if (seg === '') return;
    if (/^\s+$/.test(seg)) { segs.push({ type: 'space', text: seg }); return; }
    const m = seg.match(/^([^A-Za-z0-9'’]*)([A-Za-z0-9'’]*)([^A-Za-z0-9'’]*)$/);
    const pre = m ? m[1] : '';
    const core = m ? m[2] : seg;
    const post = m ? m[3] : '';
    const norm = normWord(core);
    if (core && norm && !STOPWORDS.has(norm)) {
      segs.push({ type: 'blank', pre, core, post, norm, idx: blankIdx });
      blankIdx++;
    } else {
      segs.push({ type: 'text', text: seg });
    }
  });
  return segs;
};

// 단어 클릭 시 보여줄 한글 뜻 사전 (소문자·구두점 제거 후 조회)
const WORD_MEANING = {
  // 공통/기능어
  i: '나', im: '나는 ~이다', "i'm": '나는 ~이다', my: '나의', me: '나를',
  you: '너', your: '너의', is: '~이다', are: '~이다(복수)', am: '~이다',
  he: '그(남자)', she: '그녀(여자)', his: '그의', her: '그녀의',
  the: '그 (정관사)', a: '하나의', an: '하나의', in: '~에/안에', on: '~에/위에',
  to: '~로', and: '그리고', can: '~할 수 있다', do: '~하다', does: '~하다', go: '가다',
  see: '보다', eat: '먹다', got: 'get의 과거 (얻었다)', have: '가지고 있다', has: '가지고 있다',
  its: '그것의', "it's": '그것은 ~이다', next: '다음의/옆의', one: '하나', two: '둘',
  // 의문사
  what: '무엇/어떤', when: '언제', why: '왜', how: '어떻게', where: '어디',
  // 1단원
  grade: '학년', first: '첫째 (1)', second: '둘째 (2)', third: '셋째 (3)',
  fourth: '넷째 (4)', fifth: '다섯째 (5)', sixth: '여섯째 (6)',
  // 2단원
  season: '계절', like: '좋아하다',
  spring: '봄', summer: '여름', fall: '가을', winter: '겨울',
  beautiful: '아름다운', colorful: '알록달록한', delicious: '맛있는',
  flowers: '꽃들', watermelon: '수박', leaves: '잎(낙엽)', food: '음식', skiing: '스키타기',
  field: '들판/현장', trip: '여행', 'field trip': '현장학습',
  // 3단원
  birthday: '생일', school: '학교', market: '시장/마켓',
  earth: '지구', day: '날', club: '동아리', festival: '축제', sports: '운동(스포츠)',
  january: '1월', february: '2월', march: '3월', april: '4월',
  october: '10월', december: '12월',
  '15th': '15일', '1st': '1일', '21st': '21일', '22nd': '22일', '10th': '10일', '2nd': '2일',
  // 4단원
  because: '왜냐하면',
  happy: '기쁜/행복한', sad: '슬픈', angry: '화난',
  tired: '피곤한', sleepy: '졸린', worried: '걱정되는',
  black: '검은', belt: '띠(벨트)',
  dog: '강아지', sick: '아픈',
  brother: '오빠/형/남동생', broke: 'break의 과거(부쉈다)', robot: '로봇',
  cleaned: '청소했다', house: '집',
  went: 'go의 과거(갔다)', bed: '침대', late: '늦은/늦게',
  math: '수학', test: '시험', tomorrow: '내일',
  // 5단원 (길찾기)
  straight: '똑바로/곧장', block: '블록(구역)', blocks: '블록(구역)들',
  turn: '돌다/꺾다', left: '왼쪽', right: '오른쪽',
  bank: '은행', hospital: '병원', restaurant: '식당', restroom: '화장실',
  bus: '버스', stop: '정류장/멈추다', 'bus stop': '버스 정류장',
  library: '도서관', park: '공원', store: '가게', abc: 'ABC(이름)',
  // 6단원 (생김새)
  look: '보이다/생기다', looks: '보이다',
  eyes: '눈', hair: '머리카락', glasses: '안경', dress: '원피스', shirt: '셔츠',
  wearing: '입고/쓰고 있는', short: '짧은', long: '긴',
  blue: '파란', gray: '회색', brown: '갈색', red: '빨간', white: '하얀', yellow: '노란',
  // ---- 3학년 6~9단원 ----
  yes: '응, 네', no: '아니, 아니요', "can't": '~할 수 없다 (cannot)', cant: '~할 수 없다 (cannot)',
  "don't": '~하지 않다 (do not)', dont: '~하지 않다 (do not)',
  // 6단원 Can you ~?
  swim: '수영하다', skate: '스케이트를 타다', ski: '스키를 타다', dance: '춤추다', cook: '요리하다',
  play: '(운동을) 하다, (악기를) 치다', soccer: '축구', ride: '타다', bike: '자전거',
  piano: '피아노', jump: '뛰다, 점프하다', rope: '줄 (jump rope : 줄넘기하다)', sing: '노래하다',
  // 7단원 What's in my bag?
  pen: '펜', ruler: '자', eraser: '지우개', notebook: '공책', crayon: '크레용', pencil: '연필',
  book: '책', umbrella: '우산', apple: '사과', teddy: '테디 (teddy bear : 곰 인형)', bear: '곰', bag: '가방',
  // 8단원 기분 · 나이
  today: '오늘', old: '나이가 ~인 (How old? 몇 살?)', years: '해, 년 (years old : ~살)',
  hungry: '배고픈',
  eight: '8, 여덟', nine: '9, 아홉', ten: '10, 열', eleven: '11, 열하나', twelve: '12, 열둘',
  birthday: '생일 (Happy birthday! 생일 축하해!)', thank: '고마워하다 (Thank you. 고마워.)',
  lunch: '점심 (lunch box : 도시락)', box: '상자 (lunch box : 도시락)', slime: '슬라임',
  // 9단원 What color is it?
  color: '색깔', it: '그것', black: '검은색', white: '하얀색', yellow: '노란색', blue: '파란색',
  green: '초록색', red: '빨간색', purple: '보라색', orange: '주황색', like: '좋아하다',
};

const lookupMeaning = (raw) => {
  if (!raw) return '';
  const key = raw.toLowerCase().replace(/[.,!?;:]/g, '');
  return WORD_MEANING[key] || '';
};

const shuffleArr = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const pickRandomBlanks = (segs, count) => {
  const idxs = segs.filter((s) => s.type === 'blank').map((s) => s.idx);
  if (idxs.length <= count) return new Set(idxs);
  return new Set(shuffleArr(idxs).slice(0, count));
};

// 보드에서 단원별로 쓰기 활동 칸을 2개씩 무작위로 뽑음
//  (4개 단원 모두 선택 시 3×4 = 총 12칸)
const WRITING_PER_UNIT = 3;
const pickWritingCells = (board, selectedUnits) => {
  const units = (selectedUnits && selectedUnits.length ? selectedUnits : ALL_UNITS);
  const out = new Set();
  units.forEach((u) => {
    const ids = board
      .filter((c) => c.type === 'normal' && c.unit === u)
      .map((c) => c.id);
    shuffleArr(ids).slice(0, WRITING_PER_UNIT).forEach((id) => out.add(id));
  });
  return out;
};

// --- 🎰 미션 룰렛 ----------------------------------------------------
// 그림칸에 멈추면 룰렛이 돌아 4가지 미션 중 하나가 나와요. (말하기가 조금 더 자주 나와요)
const MISSION_TYPES = [
  { key: 'speak', icon: '🎤', name: '말하기', desc: '질문을 듣고 영어로 대답해요', color: 'bg-sky-500' },
  { key: 'listen', icon: '👂', name: '듣고 그림 고르기', desc: '문장을 잘 듣고 알맞은 그림을 골라요', color: 'bg-emerald-500' },
  { key: 'choose', icon: '💬', name: '대답 고르기', desc: '그림을 보고 알맞은 대답을 골라요', color: 'bg-amber-500' },
  { key: 'order', icon: '🧩', name: '문장 만들기', desc: '낱말 카드를 순서대로 눌러 문장을 만들어요', color: 'bg-violet-500' },
  { key: 'blank', icon: '✏️', name: '빈칸 채우기', desc: '빈칸에 들어갈 알맞은 낱말을 골라요', color: 'bg-rose-500' },
];
// 🎡 돌림판 8칸 (학생이 눌러서 돌려요). 🍀 럭키 = 미션은 무작위, 성공하면 코인 2배!
const WHEEL = [
  { key: 'speak', icon: '🎤', label: '말하기', color: '#38bdf8' },
  { key: 'listen', icon: '👂', label: '듣고 고르기', color: '#34d399' },
  { key: 'choose', icon: '💬', label: '대답 고르기', color: '#fbbf24' },
  { key: 'order', icon: '🧩', label: '문장 만들기', color: '#a78bfa' },
  { key: 'lucky', icon: '🍀', label: '럭키 ×2', color: '#4ade80' },
  { key: 'blank', icon: '✏️', label: '빈칸 채우기', color: '#fb7185' },
  { key: 'speak', icon: '🎤', label: '말하기', color: '#38bdf8' },
  { key: 'listen', icon: '👂', label: '듣고 고르기', color: '#34d399' },
];
const WHEEL_SLICE = 360 / WHEEL.length;
const LUCKY_POOL = ['speak', 'listen', 'choose', 'order', 'blank'];
// 슈퍼 주사위(원하는 숫자 고르기)에 필요한 코인 수
const SUPER_DICE_COST = 3;

const mixUp = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// 문장 만들기용: 대답 중 6낱말 이하의 문장 하나 (예: "No, I don't. I don't have a lunch box." → "I don't have a lunch box.")
const pickSentence = (answer) => {
  const parts = (answer.match(/[^.!?]+[.!?]/g) || [answer]).map((x) => x.trim());
  const short = parts.filter((x) => x.split(/\s+/).length <= 6);
  return short.length ? short[short.length - 1] : parts[0];
};

const buildMission = (cell, type) => {
  const pool = UNIT_POOLS[cell.unit] || [];
  const base = { type, cell, tries: 0, done: null, wrong: null, picked: [] };
  if (type === 'listen') {
    const others = mixUp(pool.filter((x) => x.image !== cell.image)).slice(0, 2);
    return { ...base, options: mixUp([cell, ...others]) };
  }
  if (type === 'choose') {
    const others = mixUp([...new Set(pool.map((x) => x.answer))].filter((a) => a !== cell.answer)).slice(0, 2);
    return { ...base, options: mixUp([cell.answer, ...others]) };
  }
  if (type === 'order') {
    const sentence = pickSentence(cell.answer);
    const words = sentence.split(/\s+/).map((w, id) => ({ id, w }));
    let chips = mixUp(words);
    for (let k = 0; k < 6 && words.length > 1 && chips.every((c, i) => c.id === i); k++) chips = mixUp(words);
    return { ...base, sentence, chips };
  }
  if (type === 'blank') {
    const segs = parseForBlanks(cell.answer);
    const blanks = segs.filter((x) => x.type === 'blank');
    const target = blanks[Math.floor(Math.random() * blanks.length)];
    const low = (w) => w.toLowerCase();
    const wordsOf = (list) => [...new Set(list.flatMap((x) => parseForBlanks(x.answer).filter((g) => g.type === 'blank').map((g) => g.core)))];
    let others = wordsOf(pool).filter((w) => low(w) !== low(target.core));
    if (others.length < 2) others = [...others, ...wordsOf(Object.values(UNIT_POOLS).flat()).filter((w) => low(w) !== low(target.core) && !others.includes(w))];
    const options = mixUp([target.core, ...mixUp(others).slice(0, 2)]);
    return { ...base, segs, targetIdx: target.idx, options };
  }
  return base;
};

// --- 별 스티커 로컬 저장 --------------------------------------------
const STAR_KEY = 'boardgame_stars_v2';

const loadStars = () => {
  try {
    const raw = localStorage.getItem(STAR_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) {
    return new Set();
  }
};

// --- 뱀 모양(지그재그) 보드 배치 계산 -------------------------------
const BOARD_COLS = 6;
const snakePos = (i) => {
  const row = Math.floor(i / BOARD_COLS);
  const inRow = i % BOARD_COLS;
  const col = row % 2 === 0 ? inRow : BOARD_COLS - 1 - inRow; // 줄마다 좌↔우로 꺾임
  return { row: row + 1, col: col + 1 };
};
const nextArrow = (i, total) => {
  if (i >= total - 1) return null;
  const row = Math.floor(i / BOARD_COLS);
  const inRow = i % BOARD_COLS;
  if (inRow === BOARD_COLS - 1) return 'down';
  return row % 2 === 0 ? 'right' : 'left';
};

export default function App() {
  const [selectedUnits, setSelectedUnits] = useState(ALL_UNITS);
  const [boardSeed, setBoardSeed] = useState(null); // null = 기본 보드, 숫자 = 🎲 랜덤 보드
  const [board, setBoard] = useState(() => buildBoard(ALL_UNITS));
  // 친구 대결: 각자 고르는 말 캐릭터
  const [tokens, setTokens] = useState({ player: '👦', ai: '👧' });
  const [gameState, setGameState] = useState('lobby');
  const [turn, setTurn] = useState('player');
  const [gameMode, setGameMode] = useState('answerOnly');

  const [rpsState, setRpsState] = useState('idle');
  const [playerChoice, setPlayerChoice] = useState(null);
  const [aiChoice, setAiChoice] = useState(null);
  const [rpsResult, setRpsResult] = useState('');

  const [playerPos, setPlayerPos] = useState(0);
  const [aiPos, setAiPos] = useState(0);
  const [playerRest, setPlayerRest] = useState(false);
  const [aiRest, setAiRest] = useState(false);
  const [diceResult, setDiceResult] = useState(null);
  const [isMoving, setIsMoving] = useState(false);

  // 3D 주사위 상태
  const [isRollingDice, setIsRollingDice] = useState(false);
  const [showDicePopup, setShowDicePopup] = useState(false);
  const [diceDisplay, setDiceDisplay] = useState(1);
  const [diceTransform, setDiceTransform] = useState('rotateX(0deg) rotateY(0deg)');

  // 팝업 상태
  const [actionPopup, setActionPopup] = useState(null);
  const [catchEvent, setCatchEvent] = useState(null);
  const [previewCell, setPreviewCell] = useState(null); // 그림 클릭 시 문장 보여주기(연습용)
  const [wordHint, setWordHint] = useState(null); // 단어 클릭 시 영어·뜻 표시
  const [writeMode, setWriteMode] = useState(false); // 쓰기 활동(빈칸 채우기) 모드
  const [writeRevealed, setWriteRevealed] = useState(false); // 답 보기 눌렀는지
  const [blankSet, setBlankSet] = useState(null); // 쓰기 모드에서 실제 빈칸으로 만들 idx Set
  const [boardWritingMode, setBoardWritingMode] = useState(false); // 헤더 쓰기 활동(보드 칸 강조)
  const [writingCellIds, setWritingCellIds] = useState(() => new Set()); // 쓰기 활동 대상 칸 id 집합
  const [attemptCount, setAttemptCount] = useState(0); // 말하기 시도 횟수(3번 후 자동 통과)

  const [currentTask, setCurrentTask] = useState(null);

  // 🎰 미션 룰렛 · 🪙 코인 · ⚡ 슈퍼 주사위
  const [wheel, setWheel] = useState(null); // { cell, rot, spinning, result }
  const wheelRot = useRef(0);
  const luckyRef = useRef(false); // 🍀 럭키(코인 2배) 미션 중인지
  const [aiCoins, setAiCoins] = useState(0);

  // 👫 대결 상대: 'ai' = AI 와 대결, 'friend' = 친구 2명이 한 기기로 번갈아 하기
  //  (2명 모드에서는 내부의 'ai' 자리를 2번 친구가 씁니다)
  const [opponent, setOpponent] = useState('ai');
  const vsFriend = opponent === 'friend';
  const activeRef = useRef('player'); // 지금 미션 중인 사람
  const other = (w) => (w === 'player' ? 'ai' : 'player');
  const nameOf = (w) => (vsFriend ? (w === 'player' ? '1번 친구' : '2번 친구') : w === 'player' ? '나' : 'AI');
  const iconOf = (w) => (w === 'player' ? tokens.player : vsFriend ? tokens.ai : '🤖');
  const addCoins = (w, n) => (w === 'player' ? setCoins : setAiCoins)((c) => c + n);
  const [mission, setMission] = useState(null);
  const [coins, setCoins] = useState(0);
  const [superPicker, setSuperPicker] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [aiSpeechText, setAiSpeechText] = useState('');

  // 별 스티커 / 안내 / 토스트
  const [stars, setStars] = useState(loadStars);
  const [toast, setToast] = useState(null);
  const [showGuide, setShowGuide] = useState(true); // 접속할 때마다 항상 안내 팝업 표시

  // 칸별 마이크 녹음(연습 팝업) — 질문/대답을 각각 골라 채점
  const [practiceTarget, setPracticeTarget] = useState(null); // 'question' | 'answer' | null (현재 녹음 중)
  const [practiceResult, setPracticeResult] = useState(null); // { target, accuracy, passed, status }
  const previewRecRef = useRef(null);

  // --- 마이크 오류 방지 로직 ---
  const recognitionRef = useRef(null);
  const currentTaskRef = useRef(null);
  const isListeningRef = useRef(false);

  useEffect(() => {
    currentTaskRef.current = currentTask;
  }, [currentTask]);

  // 토스트 자동 사라짐
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const saveStars = (set) => {
    try { localStorage.setItem(STAR_KEY, JSON.stringify([...set])); } catch (e) { /* 무시 */ }
  };

  const awardStar = (cell) => {
    if (!cell) return;
    const key = exprKey(cell);
    setStars((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      saveStars(next);
      setToast('⭐ 새로운 별 스티커를 모았어요!');
      return next;
    });
  };

  const resetStars = () => {
    if (!window.confirm('모은 별 스티커를 모두 지울까요?')) return;
    setStars(new Set());
    saveStars(new Set());
    setToast('별 스티커를 초기화했어요');
  };

  const closeGuide = () => setShowGuide(false);

  const speakText = (text, rate = 0.8) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  };

  // --- 로비: 단원 선택 토글 ---
  const toggleUnit = (u) => {
    if (gameState !== 'lobby') return;
    const has = selectedUnits.includes(u);
    if (has && selectedUnits.length <= 2) {
      setToast('⚠️ 최소 2개 단원을 선택해야 해요');
      return;
    }
    const next = ALL_UNITS.filter((x) =>
      has ? x !== u && selectedUnits.includes(x) : x === u || selectedUnits.includes(x),
    );
    setSelectedUnits(next);
    setBoard(buildBoard(next, boardSeed));
    if (boardWritingMode) {
      setBoardWritingMode(false);
      setWritingCellIds(new Set());
    }
  };

  // --- 가위바위보 시뮬레이션 ---
  const handleRPS = (choice) => {
    if (rpsState !== 'idle') return;
    setPlayerChoice(choice);
    setRpsState('animating');

    let counter = 0;
    const choices = ['rock', 'paper', 'scissors'];

    const interval = setInterval(() => {
      setAiChoice(choices[counter % 3]);
      counter++;
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const finalAiChoice = choices[Math.floor(Math.random() * 3)];
      setAiChoice(finalAiChoice);

      let result = '';
      if (choice === finalAiChoice) result = 'draw';
      else if (
        (choice === 'rock' && finalAiChoice === 'scissors') ||
        (choice === 'paper' && finalAiChoice === 'rock') ||
        (choice === 'scissors' && finalAiChoice === 'paper')
      ) {
        result = 'win';
      } else {
        result = 'lose';
      }

      setRpsResult(result);
      setRpsState('result');

      setTimeout(() => {
        if (result === 'draw') {
          setRpsState('idle');
          setPlayerChoice(null);
          setAiChoice(null);
          setRpsResult('');
        } else {
          setTurn(result === 'win' ? 'player' : 'ai');
          setGameState('playing');
        }
      }, 2000);
    }, 1500);
  };

  // AI 턴 자동 실행
  useEffect(() => {
    if (opponent === 'ai' && gameState === 'playing' && turn === 'ai' && !actionPopup && !catchEvent) {
      const timer = setTimeout(() => {
        executeAiTurn();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [gameState, turn, actionPopup, catchEvent, opponent]);

  const rollDice = () => Math.floor(Math.random() * 6) + 1;

  const getDiceTransform = (finalDice) => {
    const extraX = 360 * (Math.floor(Math.random() * 2) + 2);
    const extraY = 360 * (Math.floor(Math.random() * 2) + 2);
    let targetX = extraX;
    let targetY = extraY;

    switch (finalDice) {
      case 1: break;
      case 2: targetY -= 90; break;
      case 3: targetY += 180; break;
      case 4: targetY += 90; break;
      case 5: targetX -= 90; break;
      case 6: targetX += 90; break;
    }
    return `rotateX(${targetX}deg) rotateY(${targetY}deg)`;
  };

  // bounceTo: FINISH 를 지나칠 때, FINISH 까지 간 뒤 남은 칸만큼 되돌아갈 위치
  const animateMove = (who, currentPos, targetPos, bounceTo = null) => {
    if (currentPos === targetPos) {
      if (bounceTo !== null) {
        setToast('🏁 FINISH 는 딱 맞게! 남은 칸만큼 뒤로 가요 ↩️');
        setTimeout(() => animateMove(who, currentPos, bounceTo, null), 450);
        return;
      }
      processCellLanding(targetPos, who);
      return;
    }
    const nextPos = currentPos < targetPos ? currentPos + 1 : currentPos - 1;
    sfx('hop'); // 총! 총! 총!
    if (who === 'player') setPlayerPos(nextPos);
    else setAiPos(nextPos);

    setTimeout(() => animateMove(who, nextPos, targetPos, bounceTo), 350);
  };

  // 주사위 결과로 갈 곳 계산 — FINISH 는 정확히 맞아야 도착 (넘치면 남은 만큼 뒤로)
  const planMove = (from, dice) => {
    const last = board.length - 1;
    const raw = from + dice;
    if (raw <= last) return { newPos: raw, bounceTo: null };
    return { newPos: last, bounceTo: Math.max(last - (raw - last), 0) };
  };

  const startDiceRoll = (who, finalDice, newPos, bounceTo = null) => {
    setShowDicePopup(true);
    setDiceTransform('rotateX(0deg) rotateY(0deg)');

    setTimeout(() => {
      setIsRollingDice(true);
      setDiceDisplay(finalDice);
      setDiceTransform(getDiceTransform(finalDice));
    }, 50);

    setTimeout(() => {
      setIsRollingDice(false);
      setDiceResult(`🎲 ${iconOf(who)} ${nameOf(who)}: ${finalDice}`);

      setTimeout(() => {
        setShowDicePopup(false);
        animateMove(who, who === 'player' ? playerPos : aiPos, newPos, bounceTo);
      }, 1500);
    }, 1550);
  };

  const handlePlayerTurn = (forcedDice = null) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
    }

    const who = vsFriend ? turn : 'player';
    const rest = who === 'player' ? playerRest : aiRest;
    if (rest) {
      (who === 'player' ? setPlayerRest : setAiRest)(false);
      setTurn(other(who));
      return;
    }
    setIsMoving(true);
    const dice = forcedDice || rollDice();
    const { newPos, bounceTo } = planMove(who === 'player' ? playerPos : aiPos, dice);
    startDiceRoll(who, dice, newPos, bounceTo);
  };

  // ⚡ 슈퍼 주사위: 코인 3개로 원하는 숫자를 골라 이동
  const useSuperDice = (n) => {
    setSuperPicker(false);
    addCoins(vsFriend ? turn : 'player', -SUPER_DICE_COST);
    setToast(`⚡ 슈퍼 주사위! ${n}칸 이동`);
    handlePlayerTurn(n);
  };

  const executeAiTurn = () => {
    if (aiRest) {
      setDiceResult('🤖 AI 쉬는 턴 💤');
      setAiRest(false);
      setTurn('player');
      return;
    }
    setIsMoving(true);
    let dice = rollDice();
    // 🤖 AI도 코인 3개가 있으면 슈퍼 주사위! (FINISH > 사다리 > 나 잡기 순서로 노려요)
    if (aiCoins >= SUPER_DICE_COST) {
      const n = chooseAiSuperDice();
      if (n) {
        dice = n;
        setAiCoins((c) => c - SUPER_DICE_COST);
        setToast(`🤖 AI가 ⚡ 슈퍼 주사위로 ${n}을(를) 골랐어요!`);
      }
    }
    const { newPos, bounceTo } = planMove(aiPos, dice);
    startDiceRoll('ai', dice, newPos, bounceTo);
  };

  const chooseAiSuperDice = () => {
    const last = board.length - 1;
    let best = null;
    let bestScore = 0;
    for (let n = 1; n <= 6; n++) {
      const { newPos, bounceTo } = planMove(aiPos, n);
      const dest = bounceTo ?? newPos;
      let score = 0;
      if (dest === last) score = 100;
      else if (board[dest]?.type === 'ladder') score = 50 + (board[dest].to - dest);
      else if (dest === playerPos && dest !== 0) score = 30;
      if (score > bestScore) { bestScore = score; best = n; }
    }
    return best;
  };

  const processCellLanding = (pos, who) => {
    if (pos !== 0 && pos !== board.length - 1) {
      if (who === 'player' && pos === aiPos) {
        setCatchEvent({ victim: 'ai', who, pos });
        return;
      } else if (who === 'ai' && pos === playerPos) {
        setCatchEvent({ victim: 'player', who, pos });
        return;
      }
    }
    continueCellLanding(pos, who);
  };

  const handleCatchClose = () => {
    const { victim, who, pos } = catchEvent;
    // 잡힌 말은 출발선이 아니라 3칸 뒤로
    if (victim === 'ai') setAiPos(Math.max(pos - CATCH_BACK, 0));
    if (victim === 'player') setPlayerPos(Math.max(pos - CATCH_BACK, 0));

    setCatchEvent(null);
    continueCellLanding(pos, who);
  };

  const continueCellLanding = (pos, who) => {
    const cell = board[pos];

    if (cell.type === 'finish') {
      setIsMoving(false);
      setGameState('finished');
      return;
    }

    if (cell.type === 'ladder' || cell.type === 'slide') {
      setActionPopup({ action: cell.type, who, pos, to: cell.to });
      return;
    }

    if (cell.type === 'action') {
      setActionPopup({ action: cell.action, who: who, pos: pos });
      return;
    }

    setIsMoving(false);
    if (who === 'player' || vsFriend) {
      startMissionRoulette(cell, who);
    } else {
      startAiSpeakingTask(cell);
    }
  };

  const handleActionPopupClose = () => {
    const { action, who, pos, to } = actionPopup;
    setActionPopup(null);

    let finalPos = pos;
    if (action === 'ladder' || action === 'slide') {
      // 사다리·미끄럼틀은 한 번에 휙! 이동한 뒤 도착한 칸의 문장을 말해요
      if (who === 'player') setPlayerPos(to);
      else setAiPos(to);
      setTimeout(() => processCellLanding(to, who), 600);
    } else if (action === 'forward2') {
      finalPos = Math.min(pos + 2, board.length - 1);
      animateMove(who, pos, finalPos);
    } else if (action === 'back2') {
      finalPos = Math.max(pos - 2, 0);
      animateMove(who, pos, finalPos);
    } else if (action === 'rest') {
      if (who === 'player') setPlayerRest(true);
      else setAiRest(true);
      setIsMoving(false);
      setTurn(who === 'player' ? 'ai' : 'player');
    }
  };

  const getActionMessage = () => {
    if (!actionPopup) return null;
    const { action, who } = actionPopup;
    const isMe = who === 'player' || vsFriend;

    if (action === 'ladder') {
      return {
        img: LADDER_IMG,
        title: isMe ? '사다리 타고 올라가요! ⬆️' : '앗, AI가 사다리를 탔어요! ⬆️',
        desc: `${actionPopup.pos}번 칸 → ${actionPopup.to}번 칸으로 쭉 올라갑니다!`,
        color: 'text-green-600 bg-green-50 border-green-400',
      };
    } else if (action === 'slide') {
      return {
        img: SLIDE_IMG,
        title: isMe ? '으악, 미끄럼틀! ⬇️' : '휴, AI가 미끄러졌어요! ⬇️',
        desc: `${actionPopup.pos}번 칸 → ${actionPopup.to}번 칸으로 슝~ 내려갑니다!`,
        color: 'text-red-500 bg-red-50 border-red-400',
      };
    } else if (action === 'forward2') {
      return {
        title: isMe ? '우와 신난다! 🚀' : '앗, AI가 빨라요! 🚀',
        desc: isMe ? '앞으로 2칸 더 전진합니다!' : 'AI가 앞으로 2칸 더 이동합니다!',
        color: 'text-green-600 bg-green-50 border-green-400',
      };
    } else if (action === 'back2') {
      return {
        title: isMe ? '앗, 미끄러졌어요! 🍌' : '휴, 다행이에요! 🍌',
        desc: isMe ? '뒤로 2칸 돌아갑니다 ㅠㅠ' : 'AI가 뒤로 2칸 미끄러집니다!',
        color: 'text-red-500 bg-red-50 border-red-400',
      };
    } else if (action === 'rest') {
      return {
        title: isMe ? '조금 쉬어갈까요? 💤' : 'AI도 피곤해요 💤',
        desc: isMe ? '다음 차례에는 한 번 쉬게 됩니다.' : 'AI가 다음 차례에 한 번 쉽니다.',
        color: 'text-blue-500 bg-blue-50 border-blue-400',
      };
    }
  };

  // 🎡 돌림판: 그림 칸에 멈추면 돌림판이 나오고, 학생이 눌러서 돌려요
  const startMissionRoulette = (cell, who = 'player') => {
    activeRef.current = who;
    luckyRef.current = false;
    setWheel({ cell, rot: wheelRot.current, spinning: false, result: null });
    setGameState('roulette');
  };

  // 🔊 돌림판 소리 (딸깍 / 딩동) — 처음 누를 때 만들어요
  const audioRef = useRef(null);
  const sfx = (kind) => {
    try {
      if (!audioRef.current) audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ac = audioRef.current;
      if (ac.state === 'suspended') ac.resume();
      if (kind === 'warm') return;
      const t = ac.currentTime;
      const notes =
        kind === 'tick' ? [[1500, 0, 0.035, 0.12]]
        : kind === 'hop' ? [[520, 0, 0.09, 0.14]]
        : [[784, 0, 0.18, 0.25], [1047, 0.14, 0.35, 0.25]];
      notes.forEach(([f, at, len, vol]) => {
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = kind === 'tick' ? 'square' : 'triangle';
        o.frequency.value = f;
        if (kind === 'hop') o.frequency.exponentialRampToValueAtTime(f * 1.9, t + at + len);
        g.gain.setValueAtTime(vol, t + at);
        g.gain.exponentialRampToValueAtTime(0.001, t + at + len);
        o.connect(g).connect(ac.destination);
        o.start(t + at);
        o.stop(t + at + len + 0.02);
      });
    } catch (e) {
      /* 소리가 안 되는 브라우저는 그냥 넘어가요 */
    }
  };

  const wheelSvgRef = useRef(null);
  const pointerRef = useRef(null);
  const wheelRaf = useRef(null);
  const SPIN_MS = 4800;
  useEffect(() => () => cancelAnimationFrame(wheelRaf.current), []);

  const kickPointer = (strength) => {
    const el = pointerRef.current;
    if (!el) return;
    el.style.transition = 'none';
    el.style.transform = `translateX(-50%) rotate(${-10 - 20 * strength}deg)`;
    requestAnimationFrame(() => {
      if (!pointerRef.current) return;
      el.style.transition = `transform ${0.08 + 0.25 * (1 - strength)}s cubic-bezier(.3,1.8,.5,1)`;
      el.style.transform = 'translateX(-50%) rotate(0deg)';
    });
  };

  const spinWheel = () => {
    if (!wheel || wheel.spinning || wheel.result !== null) return;
    sfx('warm'); // 소리 준비 (첫 터치)
    const idx = Math.floor(Math.random() * WHEEL.length);
    // 칸 가운데 근처의 아무 곳(칸 너비의 ±30%)에서 멈춰요 — 경계선에 딱 걸리지 않게
    const jitter = (Math.random() - 0.5) * WHEEL_SLICE * 0.6;
    const stopAt = (((360 - (idx * WHEEL_SLICE + WHEEL_SLICE / 2) + jitter) % 360) + 360) % 360;
    const from = wheelRot.current;
    const turns = 6 + Math.floor(Math.random() * 2);
    const to = from + 360 * turns + ((stopAt - (from % 360)) + 360) % 360;
    const cell = wheel.cell;
    setWheel({ ...wheel, spinning: true });

    // easeOutQuart: 처음엔 휙~ 마지막엔 딸깍…딸깍… 천천히
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    const t0 = performance.now();
    let lastPeg = Math.floor(from / WHEEL_SLICE);
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / SPIN_MS);
      const rot = from + (to - from) * ease(t);
      wheelRot.current = rot;
      if (wheelSvgRef.current) wheelSvgRef.current.style.transform = `rotate(${rot}deg)`;
      const peg = Math.floor(rot / WHEEL_SLICE);
      if (peg !== lastPeg) {
        lastPeg = peg;
        sfx('tick');
        kickPointer(1 - t); // 느려질수록 바늘이 크게 덜컹
      }
      if (t < 1) {
        wheelRaf.current = requestAnimationFrame(frame);
      } else {
        wheelRot.current = to;
        onWheelStop(idx, cell);
      }
    };
    wheelRaf.current = requestAnimationFrame(frame);
  };

  const onWheelStop = (idx, cell) => {
    sfx('ding');
    setWheel((w) => (w ? { ...w, spinning: false, result: idx } : w));
    const slice = WHEEL[idx];
    const lucky = slice.key === 'lucky';
    const key = lucky ? LUCKY_POOL[Math.floor(Math.random() * LUCKY_POOL.length)] : slice.key;
    luckyRef.current = lucky;
    if (lucky) speakText('Lucky!');
    setTimeout(() => {
      setWheel(null);
      if (key === 'speak') {
        startSpeakingTask(cell);
      } else {
        setMission({ ...buildMission(cell, key), lucky });
        setGameState('mission');
        if (key === 'listen') setTimeout(() => speakText(`${cell.question} ... ${cell.answer}`), 400);
        else setTimeout(() => speakText(cell.question), 400);
      }
    }, lucky ? 2000 : 1500);
  };

  // 미션 끝 → 성공하면 코인 +1, 그리고 AI 차례
  const finishMission = (success) => {
    if (success) {
      const gain = luckyRef.current ? 2 : 1;
      addCoins(activeRef.current, gain);
      setToast(`🪙 ${vsFriend ? `${nameOf(activeRef.current)} ` : ''}미션 성공! 코인 +${gain}${gain === 2 ? ' 🍀' : ''}`);
    }
    setTimeout(() => {
      setMission(null);
      setGameState('playing');
      setTurn(other(activeRef.current));
    }, 2200);
  };

  const failOrRetry = (m, wrong) => {
    const tries = m.tries + 1;
    if (tries >= 2) {
      setMission({ ...m, tries, wrong, done: 'fail' });
      speakText(m.cell.answer);
      finishMission(false);
    } else {
      setMission({ ...m, tries, wrong, picked: [] });
      speakText('Try again!');
    }
  };

  const pickListen = (opt) => {
    const m = mission;
    if (!m || m.done) return;
    if (opt.image === m.cell.image) {
      setMission({ ...m, done: 'ok' });
      speakText('Excellent!');
      finishMission(true);
    } else failOrRetry(m, opt.image);
  };

  const pickChoose = (ans) => {
    const m = mission;
    if (!m || m.done) return;
    if (ans === m.cell.answer) {
      setMission({ ...m, done: 'ok' });
      speakText(ans);
      finishMission(true);
    } else failOrRetry(m, ans);
  };

  const pickBlank = (w) => {
    const m = mission;
    if (!m || m.done) return;
    const right = m.segs.find((x) => x.type === 'blank' && x.idx === m.targetIdx).core;
    if (w === right) {
      setMission({ ...m, done: 'ok' });
      speakText(m.cell.answer);
      finishMission(true);
    } else failOrRetry(m, w);
  };

  const pickChip = (chip) => {
    const m = mission;
    if (!m || m.done || m.picked.some((c) => c.id === chip.id)) return;
    speakText(chip.w.replace(/[.,!?]/g, ''), 0.9);
    const picked = [...m.picked, chip];
    if (picked.length < m.chips.length) {
      setMission({ ...m, picked, wrong: null });
      return;
    }
    const made = picked.map((c) => c.w).join(' ');
    if (made === m.sentence) {
      setMission({ ...m, picked, done: 'ok' });
      setTimeout(() => speakText(m.sentence), 500);
      finishMission(true);
    } else failOrRetry({ ...m, picked }, made);
  };

  const startSpeakingTask = (cell) => {
    setGameState('speaking');
    setSpokenText('');
    setFeedback('');
    setAttemptCount(0);

    setCurrentTask({
      cell,
      question: cell.question,
      answer: cell.answer,
      mode: gameMode,
    });

    // qna 모드는 학생이 스스로 질문/대답을 만들어야 하므로 자동 음성을 재생하지 않음.
    // say:'q'(학생이 question을 말해야 하는 표현)도 정답을 미리 들려주지 않도록 자동 음성 생략.
    if (gameMode !== 'qna' && cell.say !== 'q') {
      setTimeout(() => speakText(cell.question), 500);
    }
  };

  const startListening = () => {
    if (isListeningRef.current) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('이 브라우저는 음성 인식을 지원하지 않습니다. Chrome을 사용해주세요.');
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {
        // 무시
      }
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 5; // 여러 인식 후보를 받아 통과율을 높임

    recognition.onstart = () => {
      isListeningRef.current = true;
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const result = event.results[0];
      const transcripts = [];
      for (let i = 0; i < result.length; i++) transcripts.push(result[i].transcript);
      // 학생 혼란 방지: 인식된 글자는 화면에 표시하지 않고 판정에만 사용
      checkAnswerRef(transcripts, currentTaskRef.current);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      isListeningRef.current = false;
      setIsListening(false);
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        setFeedback('마이크 연결이 불안정합니다. 다시 버튼을 눌러주세요! 🎤');
      }
    };

    recognition.onend = () => {
      isListeningRef.current = false;
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      setSpokenText('');
      setFeedback('');
      isListeningRef.current = true;
      setIsListening(true);
      recognition.start();
    } catch (e) {
      console.warn('마이크 시작 오류 방어:', e);
      isListeningRef.current = false;
      setIsListening(false);
    }
  };

  const checkAnswerRef = (transcripts, task) => {
    if (!task) return;
    const list = Array.isArray(transcripts) ? transcripts : [transcripts];

    // say:'q' 인 표현은 학생이 question(예: 제안하는 말)을 말해야 정답. 기본은 answer.
    const studentLine = task.cell?.say === 'q' ? task.question : task.answer;
    const partnerLine = task.cell?.say === 'q' ? task.answer : task.question;
    const required = contentTokens(studentLine);
    if (task.mode === 'qna') {
      contentTokens(partnerLine).forEach((t) => {
        if (!required.includes(t)) required.push(t);
      });
    }

    const isCorrect = required.length > 0 && matchAggregate(list, required);

    if (isCorrect) {
      awardStar(task.cell); // ⭐ 정확히 말하고 통과하면 별 획득
      const gain = luckyRef.current ? 2 : 1; // 🪙 미션 성공 코인 (🍀 럭키면 2개)
      addCoins(activeRef.current, gain);
      setFeedback(`Excellent! 정답입니다! 🎉 ⭐ 🪙+${gain} (다음 차례로 넘어갑니다)`);
      speakText('Excellent!');
      setTimeout(() => {
        setGameState('playing');
        setTurn(other(activeRef.current));
      }, 2500);
      return;
    }

    // 오답: 3번 시도하면 격려하고 자동으로 다음 차례로 넘김
    setAttemptCount((c) => {
      const next = c + 1;
      if (next >= 3) {
        setFeedback('정말 잘했어요! 다음 차례로 넘어갈게요 🌟');
        speakText('Great job!');
        setTimeout(() => {
          setGameState('playing');
          setTurn(other(activeRef.current));
        }, 2500);
      } else {
        setFeedback(`다시 한 번 해볼까요? (${next}/3번째 시도)`);
      }
      return next;
    });
  };

  const startAiSpeakingTask = (cell) => {
    setGameState('aiSpeaking');
    setAiSpeechText('음... 🤔');

    const question = cell.question;
    const answer = cell.answer;

    setCurrentTask({ cell, question, answer });

    const endAI = () => {
      // 🤖 AI 는 언제나 정답을 말하고 코인 +1
      setAiCoins((c) => c + 1);
      setAiSpeechText('🤖 AI 미션 성공! 🪙 +1');
      setTimeout(() => {
        setGameState('playing');
        setTurn('player');
      }, 1700);
    };

    setTimeout(() => {
      if (gameMode === 'qna') {
        setAiSpeechText(`"${question}"`);
        speakText(question);
        setTimeout(() => {
          setAiSpeechText(`"${answer}"`);
          speakText(answer);
          setTimeout(endAI, 2500);
        }, 2500);
      } else {
        // 대답만 하기 모드: AI가 학생이 말할 문장을 시범 (say:'q'면 제안하는 질문)
        const modelLine = cell.say === 'q' ? question : answer;
        setAiSpeechText(`"${modelLine}"`);
        speakText(modelLine);
        setTimeout(endAI, 2200);
      }
    }, 600);
  };

  const skipSpeaking = () => {
    setGameState('playing');
    setTurn(other(activeRef.current));
  };

  const stopPreviewRec = () => {
    if (previewRecRef.current) {
      try { previewRecRef.current.abort(); } catch (e) { /* 무시 */ }
      previewRecRef.current = null;
    }
  };

  // 상황별 격려 메시지 (연습 팝업 결과 카드)
  const practiceMessage = (r) => {
    if (!r) return '';
    if (r.status === 'nospeech') return '목소리가 안 들렸어요. 크게 말해보세요! 🔊';
    if (r.status === 'error') return '마이크 연결이 불안정해요. 다시 눌러주세요! 🎤';
    if (r.passed) return 'Excellent! 🎉';
    if (r.accuracy >= 50) return '아깝다, 조금만 더! 💪';
    return '다시 듣고 도전해봐요! 🌱';
  };

  // 칸별 마이크 녹음: 질문 또는 대답을 골라 말하면 정확도(%)를 알려주고, 통과하면 별 획득
  //  · which: 'question' | 'answer' — 채점할 문장을 인자로 받음
  //  · 채점은 게임과 완전히 동일한 로직 재사용(contentTokens + matchAggregate)
  const startPracticeListening = (which) => {
    if (!previewCell || practiceTarget) return; // 이미 녹음 중이면 무시(동시 녹음 방지)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('이 브라우저는 음성 인식을 지원하지 않습니다. Chrome을 사용해주세요.');
      return;
    }
    stopPreviewRec();

    const cell = previewCell;
    const text = which === 'question' ? cell.question : cell.answer;
    const required = contentTokens(text);

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 5; // 후보 5개를 받아 통과율↑

    recognition.onstart = () => {
      setPracticeTarget(which);
      setPracticeResult(null);
    };
    recognition.onresult = (event) => {
      const result = event.results[0];
      const transcripts = [];
      for (let i = 0; i < result.length; i++) transcripts.push(result[i].transcript);
      const accuracy = computeAccuracy(transcripts, required);
      const passed = matchAggregate(transcripts, required, true); // 연습은 약간 허용적으로
      setPracticeTarget(null);
      setPracticeResult({ target: which, accuracy, passed, status: 'ok' });
      if (passed) {
        speakText('Excellent!');
        awardStar(cell); // ⭐ 통과 시 그 문장 단위로 별 획득
      }
    };
    recognition.onerror = (event) => {
      setPracticeTarget(null);
      if (event.error === 'aborted') return;
      setPracticeResult({ target: which, status: event.error === 'no-speech' ? 'nospeech' : 'error' });
    };
    recognition.onend = () => setPracticeTarget((t) => (t === which ? null : t));

    previewRecRef.current = recognition;
    try {
      setPracticeTarget(which);
      setPracticeResult(null);
      recognition.start();
    } catch (e) {
      setPracticeTarget(null);
    }
  };

  const handleCellClick = (cell) => {
    if (
      cell.type !== 'normal' ||
      (gameState !== 'playing' && gameState !== 'lobby') ||
      isMoving ||
      showDicePopup ||
      actionPopup ||
      catchEvent
    )
      return;

    setWordHint(null);
    setWriteRevealed(false);
    setPracticeTarget(null);
    setPracticeResult(null);
    setPreviewCell(cell);

    if (boardWritingMode && writingCellIds.has(cell.id)) {
      // 헤더 쓰기 활동 모드 + 쓰기 대상 칸: 바로 빈칸 채우기로 열기 (자동 음성 X)
      const segs = parseForBlanks(cell.answer);
      setBlankSet(pickRandomBlanks(segs, 2));
      setWriteMode(true);
    } else {
      // 쓰기 모드여도 쓰기 대상 칸이 아니면 평소처럼 듣기/연습 팝업
      setWriteMode(false);
      setBlankSet(null);
      speakText(`${cell.question} ... ${cell.answer}`);
    }
  };

  const closePreview = () => {
    stopPreviewRec(); // 팝업 닫으면 녹음 자동 중단
    // 팝업 닫으면 읽어 주던 문장도 바로 멈춤
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setPreviewCell(null);
    setPracticeTarget(null);
    setPracticeResult(null);
    setWordHint(null);
    setWriteMode(false);
    setWriteRevealed(false);
    setBlankSet(null);
  };

  const reshuffleBlanks = () => {
    if (!previewCell) return;
    const segs = parseForBlanks(previewCell.answer);
    setBlankSet(pickRandomBlanks(segs, 2));
    setWriteRevealed(false);
  };

  const revealWriting = () => {
    setWriteRevealed(true);
  };

  const hideRevealed = () => {
    setWriteRevealed(false);
  };

  // 🎲 보드 랜덤으로 하기 / 📌 기본 보드로
  const randomizeBoard = (on = true) => {
    const seed = on ? Math.floor(Math.random() * 4294967296) >>> 0 : null;
    const nb = buildBoard(selectedUnits, seed);
    setBoardSeed(seed);
    setBoard(nb);
    if (boardWritingMode) setWritingCellIds(pickWritingCells(nb, selectedUnits));
    setToast(on ? '🎲 새 보드! 그림 · 사다리 · 미끄럼틀 자리가 모두 바뀌었어요' : '📌 기본 보드로 돌아왔어요');
  };

  const resetGame = () => {
    setBoard(buildBoard(selectedUnits, boardSeed));
    setPlayerPos(0);
    setAiPos(0);
    setPlayerRest(false);
    setAiRest(false);
    setRpsState('idle');
    setPlayerChoice(null);
    setAiChoice(null);
    setGameState('lobby');
    setTurn('player');
    setDiceResult(null);
    setShowDicePopup(false);
    setActionPopup(null);
    setCatchEvent(null);
    setPreviewCell(null);
    setWordHint(null);
    setWriteMode(false);
    setWriteRevealed(false);
    setBlankSet(null);
    setBoardWritingMode(false);
    setWritingCellIds(new Set());
    setAttemptCount(0);
    setWheel(null);
    setMission(null);
    setCoins(0);
    setAiCoins(0);
    setSuperPicker(false);
  };

  const toggleBoardWriting = () => {
    if (boardWritingMode) {
      setBoardWritingMode(false);
      setWritingCellIds(new Set());
    } else {
      setWritingCellIds(pickWritingCells(board, selectedUnits));
      setBoardWritingMode(true);
    }
  };

  const handleModeChange = (mode) => {
    // 모드만 바꾸고 보드 순서/진행 상태는 유지(원치 않는 재배치 방지)
    setGameMode(mode);
  };

  const renderDots = (num) => {
    const dot = 'w-6 h-6 bg-slate-700 rounded-full shadow-inner';
    const redDot = 'w-8 h-8 bg-red-600 rounded-full shadow-inner';
    switch (num) {
      case 1:
        return <div className={redDot}></div>;
      case 2:
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className={`${dot} self-start`}></div>
            <div className={`${dot} self-end`}></div>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between items-center">
            <div className={`${dot} self-start`}></div>
            <div className={dot}></div>
            <div className={`${dot} self-end`}></div>
          </div>
        );
      case 4:
        return (
          <div className="w-full h-full p-4 grid grid-cols-2 grid-rows-2 gap-4 place-items-center">
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
          </div>
        );
      case 5:
        return (
          <div className="w-full h-full p-4 flex flex-col justify-between">
            <div className="flex justify-between">
              <div className={dot}></div>
              <div className={dot}></div>
            </div>
            <div className="flex justify-center">
              <div className={dot}></div>
            </div>
            <div className="flex justify-between">
              <div className={dot}></div>
              <div className={dot}></div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="w-full h-full p-4 grid grid-cols-2 grid-rows-3 gap-2 place-items-center">
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
            <div className={dot}></div>
          </div>
        );
      default:
        return null;
    }
  };

  const appStyle = {
    fontFamily: "'Comic Sans MS', 'Chalkboard SE', 'Comic Neue', 'NanumSquareRound', 'Nanum Gothic', sans-serif",
  };

  const unitCount = selectedUnits.length;
  const perUnitCells = Math.floor(CONTENT_SLOTS / Math.max(1, unitCount));

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-amber-100 via-orange-100 to-amber-300 text-gray-800 p-4 flex flex-col items-center relative overflow-hidden"
      style={appStyle}
    >
      <style>{`
        @import url('https://hangeul.pstatic.net/hangeul_static/css/nanum-square-round.css');


        @keyframes writing-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(167,139,250,0.6); }
          50%       { box-shadow: 0 0 0 8px rgba(167,139,250,0); }
        }
        .writing-glow { animation: writing-glow 1.4s ease-out infinite; }

        @keyframes float-emoji {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50%       { transform: translateY(-18px) rotate(6deg); }
        }
        .float-emoji { animation: float-emoji 5s ease-in-out infinite; }

        @keyframes toast-in {
          0% { transform: translate(-50%, -20px) scale(0.8); opacity: 0; }
          100% { transform: translate(-50%, 0) scale(1); opacity: 1; }
        }
        .toast-in { animation: toast-in 0.35s ease-out; }

        .perspective-1000 { perspective: 1000px; }
        .cube-container {
          transform-style: preserve-3d;
          width: 100%;
          height: 100%;
          position: absolute;
        }
        .dice-face {
          position: absolute;
          width: 128px;
          height: 128px;
          background: #f8fafc;
          border: 4px solid #cbd5e1;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 0 20px rgba(0,0,0,0.05);
        }
        .face-front  { transform: rotateY(0deg) translateZ(64px); }
        .face-right  { transform: rotateY(90deg) translateZ(64px); }
        .face-back   { transform: rotateY(180deg) translateZ(64px); }
        .face-left   { transform: rotateY(-90deg) translateZ(64px); }
        .face-top    { transform: rotateX(90deg) translateZ(64px); }
        .face-bottom { transform: rotateX(-90deg) translateZ(64px); }
      `}</style>

      {/* 학교·교실 장식 이모지 (배경) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-6 left-4 text-5xl md:text-6xl opacity-80 float-emoji">🏫</div>
        <div className="absolute top-24 right-8 text-4xl md:text-5xl opacity-70 float-emoji" style={{ animationDelay: '1.2s' }}>📚</div>
        <div className="absolute bottom-24 left-10 text-4xl md:text-5xl opacity-70 float-emoji" style={{ animationDelay: '0.6s' }}>🎒</div>
        <div className="absolute bottom-10 right-12 text-4xl md:text-5xl opacity-70 float-emoji" style={{ animationDelay: '2s' }}>🍎</div>
        <div className="absolute top-1/2 left-2 text-4xl md:text-5xl opacity-50 float-emoji" style={{ animationDelay: '1.6s' }}>✏️</div>
        <div className="absolute top-1/3 right-2 text-4xl md:text-5xl opacity-50 float-emoji" style={{ animationDelay: '2.4s' }}>🎈</div>
        <div className="absolute bottom-1/3 right-6 text-4xl md:text-5xl opacity-50 float-emoji" style={{ animationDelay: '0.9s' }}>🎨</div>
      </div>

      {/* 별 스티커 획득 토스트 */}
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[95] toast-in">
          <div className="bg-white/95 border-4 border-amber-400 text-amber-800 font-black text-lg md:text-xl px-6 py-3 rounded-full shadow-[0_8px_0_0_rgba(251,191,36,0.6)] whitespace-nowrap">
            {toast}
          </div>
        </div>
      )}

      <header className="w-full max-w-6xl mb-4 z-10 rounded-3xl overflow-hidden shadow-[0_6px_0_0_rgba(0,0,0,0.15)] border-4 border-white/80">
        {/* 제목 띠 (칠판) */}
        <div className="relative bg-gradient-to-br from-emerald-800 via-green-800 to-emerald-900 border-b-8 border-[#a0703c] px-4 py-4 md:py-5 text-center overflow-hidden">
          <div className="absolute top-1 left-3 text-2xl md:text-3xl opacity-70 select-none pointer-events-none">🖍️</div>
          <div className="absolute bottom-1 right-3 text-2xl md:text-3xl opacity-70 select-none pointer-events-none">📏</div>
          <h1 className="relative text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight break-keep drop-shadow-[0_2px_0_rgba(0,0,0,0.35)]">
            🎒 3학년 6~9단원 주요표현 보드게임{' '}
            <span className="text-yellow-200">with Writing</span> ✏️
          </h1>
        </div>

        {/* 버튼 툴바 */}
        <div className="bg-white/95 backdrop-blur-sm px-3 py-3 flex flex-wrap gap-2 justify-center items-center">
          <button
            onClick={() => setShowGuide(true)}
            className="px-4 py-2 rounded-xl font-bold whitespace-nowrap bg-sky-100 hover:bg-sky-200 text-sky-800 border-2 border-sky-300 transition-all"
          >
            📖 활동 방법
          </button>

          <div className="flex bg-gray-200 p-1 rounded-xl shadow-inner">
            <button
              onClick={() => handleModeChange('answerOnly')}
              className={`px-3 py-2 rounded-lg font-bold transition-all text-sm md:text-base whitespace-nowrap ${gameMode === 'answerOnly' ? 'bg-white shadow-sm text-sky-800 border border-gray-300' : 'text-gray-500 hover:text-gray-700'}`}
            >
              대답만 하기
            </button>
            <button
              onClick={() => handleModeChange('qna')}
              className={`px-3 py-2 rounded-lg font-bold transition-all text-sm md:text-base whitespace-nowrap ${gameMode === 'qna' ? 'bg-white shadow-sm text-sky-800 border border-gray-300' : 'text-gray-500 hover:text-gray-700'}`}
            >
              질문&대답 같이
            </button>
          </div>

          <button
            onClick={toggleBoardWriting}
            className={`px-5 py-2 rounded-xl font-bold transition-all whitespace-nowrap shadow-[0_4px_0_0_rgba(124,58,237,1)] active:shadow-[0_0px_0_0_rgba(124,58,237,1)] active:translate-y-1 ${boardWritingMode ? 'bg-violet-600 text-white' : 'bg-violet-500 hover:bg-violet-400 text-white'}`}
          >
            {boardWritingMode ? '✏️ 쓰기 활동 끄기' : '✏️ 쓰기 활동'}
          </button>

          <button
            onClick={resetGame}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-amber-950 rounded-xl font-bold transition-all shadow-[0_4px_0_0_rgba(180,83,9,1)] active:shadow-[0_0px_0_0_rgba(180,83,9,1)] active:translate-y-1 whitespace-nowrap"
          >
            🔄 처음부터 다시 하기
          </button>
        </div>
      </header>

      {/* 별 스티커 진행 막대 */}
      <div className="w-full max-w-6xl bg-white/95 p-3 md:p-4 rounded-2xl shadow-md mb-4 z-10 border-2 border-amber-300">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 font-black text-amber-700 text-base md:text-lg whitespace-nowrap">
            ⭐ 내 별 스티커 <span className="text-amber-900">{stars.size}</span> / {TOTAL_EXPRESSIONS}
          </div>
          <div className="flex-1 min-w-[140px] h-4 bg-amber-100 rounded-full overflow-hidden border border-amber-300">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500"
              style={{ width: `${Math.round((stars.size / TOTAL_EXPRESSIONS) * 100)}%` }}
            />
          </div>
          <button
            onClick={resetStars}
            className="text-xs md:text-sm text-slate-400 hover:text-rose-500 font-bold underline whitespace-nowrap"
          >
            별 초기화
          </button>
        </div>
      </div>

      {boardWritingMode && (
        <div className="w-full max-w-6xl bg-violet-100 border-4 border-violet-400 p-3 rounded-2xl mb-4 text-center z-10 animate-pulse">
          <p className="text-base md:text-lg font-black text-violet-800">
            ✏️ 쓰기 활동 — 단원별 3개씩, 총 <span className="text-violet-900">{writingCellIds.size}개 칸</span>에 표시된 ✏️ 쓰기 칸을 눌러보세요
          </p>
        </div>
      )}

      {gameState === 'lobby' && (
        <div className="w-full max-w-6xl bg-white/95 p-4 md:p-5 rounded-2xl shadow-md mb-4 z-10 border-4 border-[#a0703c] shadow-[0_6px_0_0_rgba(160,112,60,0.35)]">
          <h2 className="text-lg md:text-2xl font-black text-emerald-800 text-center mb-4">
            💡 그림을 클릭하면 질문과 대답이 나와요. 듣고 · 따라 말하고 · 🎤 녹음하고 · 공책에 써봅시다!
          </h2>

          <p className="text-center text-sm md:text-base font-black text-slate-600 mb-2">
            🎯 복습할 단원을 골라보세요 (켠 단원으로만 보드가 만들어져요)
          </p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-3">
            {ALL_UNITS.map((u) => {
              const on = selectedUnits.includes(u);
              return (
                <button
                  key={u}
                  onClick={() => toggleUnit(u)}
                  className={`px-4 py-2 rounded-full font-black text-sm md:text-base border-2 transition-all shadow-[0_3px_0_0_rgba(0,0,0,0.15)] active:translate-y-0.5 active:shadow-none ${
                    on ? UNIT_TOGGLE_ON[u] : 'bg-white text-slate-400 border-slate-300 opacity-70'
                  }`}
                >
                  {on ? '✅ ' : ''}{u}
                </button>
              );
            })}
          </div>

          {/* 🎲 보드 랜덤 */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-3">
            <button
              onClick={() => randomizeBoard(true)}
              className="px-5 py-2 rounded-full font-black text-sm md:text-lg text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 border-2 border-violet-600 shadow-[0_3px_0_0_rgba(91,33,182,1)] active:translate-y-0.5 active:shadow-none hover:brightness-110"
            >
              🎲 보드 랜덤으로 하기
            </button>
            {boardSeed !== null && (
              <button
                onClick={() => randomizeBoard(false)}
                className="px-4 py-2 rounded-full font-black text-sm md:text-base text-slate-600 bg-white border-2 border-slate-300 shadow-[0_3px_0_0_rgba(0,0,0,0.12)] active:translate-y-0.5 active:shadow-none"
              >
                📌 기본 보드로
              </button>
            )}
            <span className="text-xs md:text-sm font-bold text-slate-500">
              {boardSeed === null ? '지금은 기본 보드예요' : '그림 · 사다리 · 미끄럼틀 · 찬스칸 자리가 모두 새로 바뀌었어요!'}
            </span>
          </div>

          <p className="text-center text-sm md:text-base font-black text-slate-600 mb-2">🎮 누구와 할까요?</p>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-4">
            {[
              { k: 'ai', t: '🤖 AI와 대결 (1명)', on: 'bg-red-500 border-red-600 text-white' },
              { k: 'friend', t: '👫 친구와 대결 (2명)', on: 'bg-pink-500 border-pink-600 text-white' },
            ].map((o) => (
              <button
                key={o.k}
                onClick={() => setOpponent(o.k)}
                className={`px-5 py-2 rounded-full font-black text-sm md:text-lg border-2 transition-all shadow-[0_3px_0_0_rgba(0,0,0,0.15)] active:translate-y-0.5 active:shadow-none ${
                  opponent === o.k ? o.on : 'bg-white text-slate-400 border-slate-300 opacity-70'
                }`}
              >
                {opponent === o.k ? '✅ ' : ''}{o.t}
              </button>
            ))}
          </div>
          {vsFriend && (
              <p className="text-center text-xs md:text-sm font-bold text-pink-600 -mt-2 mb-3">
                한 기기로 번갈아 해요 · 1번 친구(파랑) vs 2번 친구(분홍) · 각자 자기 차례에 돌림판을 돌리고 미션을 해요
              </p>
          )}
          {(
            <>
              {/* 🐾 내 말 고르기 (AI 대결: 나만 / 친구 대결: 두 명 모두) */}
              <div className={`grid gap-3 mb-4 ${vsFriend ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
                {(vsFriend
                  ? [
                      { w: 'player', name: '1번 친구', ring: 'border-blue-400 bg-blue-50', on: 'from-blue-400 to-blue-700', txt: 'text-blue-700' },
                      { w: 'ai', name: '2번 친구', ring: 'border-pink-400 bg-pink-50', on: 'from-pink-400 to-pink-600', txt: 'text-pink-700' },
                    ]
                  : [{ w: 'player', name: '나', ring: 'border-blue-400 bg-blue-50', on: 'from-blue-400 to-blue-700', txt: 'text-blue-700' }]
                ).map((o) => {
                  const mine = tokens[o.w];
                  const theirs = vsFriend ? tokens[other(o.w)] : null;
                  return (
                    <div key={o.w} className={`rounded-2xl border-4 ${o.ring} p-3`}>
                      <p className={`text-center font-black ${o.txt} mb-2`}>
                        🐾 {o.name}의 말 고르기 : <span className="text-2xl align-middle">{mine}</span>
                      </p>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {TOKEN_CHOICES.map((t) => {
                          const sel = t === mine;
                          const taken = t === theirs;
                          return (
                            <button
                              key={t}
                              data-token={`${o.w}-${t}`}
                              disabled={taken}
                              onClick={() => setTokens((tk) => ({ ...tk, [o.w]: t }))}
                              className={`w-11 h-11 md:w-12 md:h-12 rounded-full text-2xl flex items-center justify-center border-[3px] transition-all ${
                                sel
                                  ? `bg-gradient-to-br ${o.on} border-white ring-4 ring-amber-300 scale-110 shadow-lg`
                                  : taken
                                    ? 'bg-slate-100 border-slate-200 opacity-30 cursor-not-allowed'
                                    : 'bg-white border-slate-200 hover:scale-110 hover:border-amber-300'
                              }`}
                              title={taken ? '친구가 고른 말이에요' : ''}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <p className="text-center text-base md:text-lg font-black text-emerald-800">
            선택 <span className="text-amber-600">{unitCount}개</span> 단원 · 단원당 약{' '}
            <span className="text-amber-600">{perUnitCells}칸</span>
          </p>
          <p className="text-center text-xs md:text-sm font-bold text-rose-500 mt-1">
            ※ 최소 2개 단원을 선택해야 게임을 시작할 수 있어요
          </p>
          <div className="flex justify-center mt-4 mb-1">
              <button
                onClick={() => {
                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
                  }
                  setGameState('rps');
                }}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white rounded-full font-black text-2xl md:text-3xl shadow-[0_8px_0_0_rgba(180,83,9,1)] active:shadow-none active:translate-y-2 transition-all flex items-center gap-3 border-4 border-white animate-bounce mx-auto"
              >
                🚀 게임 시작하기!
              </button>
          </div>
        </div>
      )}

      {gameState === 'playing' && (() => {
        const human = turn === 'player' || vsFriend; // 사람이 주사위를 굴리는 차례
        const curRest = turn === 'player' ? playerRest : aiRest;
        const curCoins = turn === 'player' ? coins : aiCoins;
        const busy = isMoving || showDicePopup || actionPopup || catchEvent;
        return (
        <div className={`w-full max-w-6xl bg-white/95 p-4 rounded-2xl shadow-[0_4px_0_0_rgba(0,0,0,0.2)] mb-4 flex justify-between items-center border-l-8 z-10 ${turn === 'player' ? 'border-blue-500' : vsFriend ? 'border-pink-500' : 'border-red-500'}`}>
          <div className="text-xl font-bold w-1/3 flex items-center gap-2">
            {turn === 'player' ? (
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg border-2 border-blue-300 shadow-sm flex items-center gap-2">
                {iconOf('player')} {vsFriend ? '1번 친구 차례' : '내 차례'}
              </span>
            ) : vsFriend ? (
              <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-lg border-2 border-pink-300 shadow-sm flex items-center gap-2">
                {iconOf('ai')} 2번 친구 차례
              </span>
            ) : (
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-lg border-2 border-red-300 shadow-sm flex items-center gap-2 animate-pulse">
                🤖 AI 차례...
              </span>
            )}
          </div>

          <div className="w-1/3 flex justify-center items-center gap-2 flex-wrap">
            <div className="text-base md:text-lg bg-yellow-100 text-yellow-800 border-2 border-yellow-400 px-3 py-2 rounded-xl font-black shadow-sm whitespace-nowrap" title="미션에 성공하면 코인을 받아요">
              {iconOf('player')} 🪙 {coins} <span className="text-yellow-400 mx-1">|</span> {iconOf('ai')} 🪙 {aiCoins}
            </div>
            {diceResult && !showDicePopup && (
              <div className="text-lg bg-cyan-100 text-cyan-900 border-2 border-cyan-300 px-6 py-2 rounded-xl font-black shadow-sm transition-all">
                {diceResult}
              </div>
            )}
          </div>

          <div className="w-1/3 flex justify-end relative">
            {human && !busy && !curRest && (
              <div className="absolute -top-10 right-0 md:-top-12 whitespace-nowrap text-xs md:text-sm font-bold text-amber-700 animate-bounce bg-amber-100 px-3 py-1 rounded-full border border-amber-300 shadow-sm z-20">
                {vsFriend ? `${iconOf(turn)} ${nameOf(turn)}, 주사위를 굴려요! 👇` : '내가 주사위 굴리기 버튼을 눌러서 시작해봅시다! 👇'}
              </div>
            )}
            {human && !curRest && (
              <button
                onClick={() => setSuperPicker(true)}
                disabled={curCoins < SUPER_DICE_COST || busy}
                className={`mr-2 px-3 md:px-4 py-3 rounded-2xl font-black text-sm md:text-base transition-all border-2 whitespace-nowrap ${
                  curCoins >= SUPER_DICE_COST && !busy
                    ? 'bg-fuchsia-500 hover:bg-fuchsia-400 text-white border-fuchsia-600 shadow-[0_5px_0_0_rgba(162,28,175,1)] active:shadow-none active:translate-y-1 animate-pulse'
                    : 'bg-slate-100 text-slate-400 border-slate-300 cursor-not-allowed'
                }`}
                title="코인 3개로 원하는 숫자를 골라 움직여요"
              >
                ⚡ 슈퍼 주사위 (🪙{SUPER_DICE_COST})
              </button>
            )}
            <button
              onClick={() => handlePlayerTurn()}
              disabled={!human || busy}
              className={`px-8 py-3 rounded-2xl font-black text-white text-lg transition-all
                ${
                  curRest && human
                    ? 'bg-purple-500 hover:bg-purple-400 border-2 border-purple-600 shadow-[0_5px_0_0_rgba(147,51,234,1)] active:shadow-none active:translate-y-1 cursor-pointer animate-pulse'
                    : human && !busy
                      ? 'bg-amber-500 hover:bg-amber-400 border-2 border-amber-600 shadow-[0_5px_0_0_rgba(180,83,9,1)] active:shadow-none active:translate-y-1 cursor-pointer'
                      : 'bg-gray-400 border-2 border-gray-500 shadow-[0_5px_0_0_rgba(107,114,128,1)] cursor-not-allowed opacity-80'
                }`}
            >
              {curRest && human
                ? '쿨쿨.. 한 번 쉬기 (턴 넘기기) 💤'
                : busy
                  ? '기다려주세요...'
                  : '주사위 굴리기'}
            </button>
          </div>
        </div>
        );
      })()}

      <div
        className={`w-full max-w-6xl p-6 md:p-12 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] grid gap-3 md:gap-5 relative z-10 border-[14px] border-[#a0703c] bg-gradient-to-br from-lime-50 to-emerald-100 overflow-visible ${gameState === 'lobby' ? 'mb-24' : ''}`}
        style={{ gridTemplateColumns: `repeat(${BOARD_COLS}, minmax(0, 1fr))` }}
      >
        {/* 판 모서리 학용품 장식 */}
        <div className="absolute -top-5 -left-4 text-4xl md:text-5xl select-none pointer-events-none rotate-[-12deg] z-20">📐</div>
        <div className="absolute -top-5 -right-4 text-4xl md:text-5xl select-none pointer-events-none rotate-[12deg] z-20">⭐</div>
        <div className="absolute -bottom-5 -left-4 text-4xl md:text-5xl select-none pointer-events-none z-20">🖍️</div>
        <div className="absolute -bottom-5 -right-4 text-4xl md:text-5xl select-none pointer-events-none z-20">📓</div>

        {board.map((cell, idx) => {
          const isPlayerHere = playerPos === idx;
          const isAiHere = aiPos === idx;
          const { row, col } = snakePos(idx);
          const arrow = nextArrow(idx, board.length);
          const collected = cell.type === 'normal' && stars.has(exprKey(cell));

          let baseStyle =
            'w-full h-32 md:h-44 rounded-2xl flex flex-col items-center justify-center relative transform transition-all duration-300 hover:-translate-y-1 z-10 group';
          let cellStyle = '';

          if (cell.type === 'normal') {
            const unitCell = UNIT_CELL[cell.unit] || 'bg-white border-slate-300 shadow-[0_6px_0_0_#cbd5e1]';
            const writingHi =
              boardWritingMode && writingCellIds.has(idx)
                ? ' writing-glow ring-2 ring-violet-300'
                : '';
            cellStyle = `${baseStyle} ${unitCell} border-[3px] cursor-pointer hover:brightness-105${writingHi}`;
          } else if (cell.type === 'start') {
            cellStyle = `${baseStyle} bg-gradient-to-b from-amber-200 to-amber-400 border-[3px] border-amber-500 shadow-[0_6px_0_0_#b45309]`;
          } else if (cell.type === 'finish') {
            cellStyle = `${baseStyle} bg-gradient-to-b from-rose-400 to-rose-600 border-[3px] border-rose-700 shadow-[0_6px_0_0_#9f1239]`;
          } else if (cell.type === 'action') {
            // 찬스 칸: 점선 테두리로 구분
            let actionColor =
              cell.action === 'rest'
                ? 'bg-blue-100 border-blue-400'
                : cell.action === 'forward2'
                  ? 'bg-green-100 border-green-400'
                  : 'bg-red-100 border-red-400';
            cellStyle = `${baseStyle} ${actionColor} border-[3px] border-dashed`;
          } else if (cell.type === 'ladder') {
            cellStyle = `${baseStyle} bg-gradient-to-b from-lime-100 to-green-200 border-[3px] border-green-500 shadow-[0_6px_0_0_#16a34a]`;
          } else if (cell.type === 'slide') {
            cellStyle = `${baseStyle} bg-gradient-to-b from-orange-100 to-rose-200 border-[3px] border-rose-400 shadow-[0_6px_0_0_#e11d48]`;
          }

          return (
            <div
              key={idx}
              className={cellStyle}
              style={{ gridColumnStart: col, gridRowStart: row }}
              onClick={() => handleCellClick(cell)}
            >
              {/* 진행 방향 화살표 */}
              {arrow === 'right' && (
                <div className="absolute top-1/2 -right-3 md:-right-4 -translate-y-1/2 text-sky-700 text-xl md:text-2xl font-black z-20 drop-shadow-sm">▶</div>
              )}
              {arrow === 'left' && (
                <div className="absolute top-1/2 -left-3 md:-left-4 -translate-y-1/2 text-sky-700 text-xl md:text-2xl font-black z-20 drop-shadow-sm">◀</div>
              )}
              {arrow === 'down' && (
                <div className="absolute left-1/2 -bottom-3 md:-bottom-4 -translate-x-1/2 text-sky-700 text-xl md:text-2xl font-black z-20 drop-shadow-sm">▼</div>
              )}

              <div className="absolute -top-4 -left-2 md:-top-5 md:-left-3 flex gap-1 z-30 w-full px-1">
                {isPlayerHere && (
                  <div key={`p${idx}`} className="token-hop z-40">
                    <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-400 to-blue-700 rounded-full border-[3px] border-white shadow-[0_6px_8px_rgba(0,0,0,0.5),inset_0_4px_4px_rgba(255,255,255,0.4)] flex items-center justify-center text-xl md:text-2xl ${isMoving ? '' : 'animate-bounce'}`}>
                      {iconOf('player')}
                    </div>
                  </div>
                )}
                {isAiHere && (
                  <div key={`a${idx}`} className="token-hop z-30">
                  <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${vsFriend ? 'from-pink-400 to-pink-600' : 'from-red-400 to-red-700'} rounded-full border-[3px] border-white shadow-[0_6px_8px_rgba(0,0,0,0.5),inset_0_4px_4px_rgba(255,255,255,0.4)] flex items-center justify-center text-xl md:text-2xl overflow-hidden`}>
                    {vsFriend ? (
                      <span>{iconOf('ai')}</span>
                    ) : (
                      <CellImage src={AI_FRIEND_IMG} alt="AI 친구" fallbackEmoji="🤖" className="w-full h-full object-cover" fallbackClass="text-xl md:text-2xl" />
                    )}
                  </div>
                  </div>
                )}
              </div>

              {cell.type === 'normal' && (
                <>
                  {collected && (
                    <div className="absolute -top-2 right-1 text-lg md:text-2xl z-30 drop-shadow-sm" title="별 스티커를 모은 표현이에요">⭐</div>
                  )}
                  {boardWritingMode && writingCellIds.has(idx) && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 bg-violet-600 text-white text-[10px] md:text-xs font-black px-2 py-0.5 rounded-full shadow-[0_3px_0_0_rgba(76,29,149,1)] border-2 border-white whitespace-nowrap animate-bounce">
                      ✏️ 쓰기
                    </div>
                  )}
                  <div className="absolute top-1 right-1 text-xs bg-white/50 rounded-full w-5 h-5 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-all">
                    🔊
                  </div>
                  <CellImage
                    src={cell.image}
                    alt={cell.answer}
                    fallbackEmoji={cell.emoji}
                    className="w-[76px] h-[76px] md:w-28 md:h-28 object-contain mb-1 drop-shadow-md transform transition-transform group-hover:scale-110"
                    fallbackClass="text-5xl md:text-7xl mb-1 drop-shadow-md transform transition-transform group-hover:scale-110"
                  />
                  <div
                    className={`text-[9px] md:text-xs font-black border-2 px-2 py-0.5 rounded-full shadow-inner ${UNIT_COLORS[cell.unit] || 'text-slate-600 bg-white border-slate-300'}`}
                  >
                    {cell.unit}
                  </div>
                </>
              )}

              {(cell.type === 'ladder' || cell.type === 'slide') && (
                <>
                  <CellImage
                    src={cell.type === 'ladder' ? LADDER_IMG : SLIDE_IMG}
                    alt={cell.type === 'ladder' ? '사다리' : '미끄럼틀'}
                    fallbackEmoji={cell.type === 'ladder' ? '⬆️' : '⬇️'}
                    className="w-[64px] h-[64px] md:w-24 md:h-24 object-contain drop-shadow-md"
                    fallbackClass="text-4xl md:text-6xl"
                  />
                  <div
                    className={`mt-1 text-[10px] md:text-sm font-black px-2 py-0.5 rounded-full text-white border-2 border-white shadow whitespace-nowrap ${cell.type === 'ladder' ? 'bg-green-600' : 'bg-rose-500'}`}
                  >
                    {cell.type === 'ladder' ? `사다리 ▶ ${cell.to}번` : `미끄럼틀 ▶ ${cell.to}번`}
                  </div>
                </>
              )}

              {cell.type === 'action' && (
                <div className="text-[10px] md:text-sm font-black text-center whitespace-pre-line p-1 text-slate-700 drop-shadow-sm leading-tight">
                  {cell.label}
                </div>
              )}

              {cell.type === 'start' && (
                <div className="flex flex-col items-center">
                  <span className="text-2xl md:text-4xl leading-none drop-shadow">🚩</span>
                  <span className="font-black text-sm md:text-lg text-white tracking-wider drop-shadow-md">START</span>
                </div>
              )}
              {cell.type === 'finish' && (
                <div className="flex flex-col items-center">
                  <span className="text-2xl md:text-4xl leading-none drop-shadow">🏁</span>
                  <span className="font-black text-sm md:text-lg text-white tracking-wider drop-shadow-md">FINISH</span>
                </div>
              )}

              <div className="absolute -bottom-2 right-1 md:right-2 w-5 h-5 md:w-7 md:h-7 bg-[#1e5a8a] text-white rounded-full flex items-center justify-center text-[9px] md:text-sm font-black shadow-[0_3px_0_0_rgba(0,0,0,0.3)] border-2 border-white z-20">
                {idx}
              </div>
            </div>
          );
        })}
      </div>

      {/* 활동 방법 안내 팝업 */}
      {showGuide && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[90] p-4 backdrop-blur-sm" onClick={closeGuide}>
          <div
            className="bg-white rounded-[2rem] p-6 md:p-8 max-w-lg w-full shadow-2xl border-8 border-cyan-400 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeGuide}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-black text-xl flex items-center justify-center z-10"
            >
              ✕
            </button>
            <h2 className="text-2xl md:text-3xl font-black text-cyan-700 text-center mb-1">📖 활동 방법</h2>
            <p className="text-center text-sm font-bold text-slate-500 mb-5">🏫 이렇게 놀며 공부해요!</p>

            <div className="space-y-3 text-left">
              {[
                { n: '1', c: 'bg-sky-100 border-sky-300 text-sky-800', t: '그림 칸을 눌러 질문·대답을 듣고 따라 말해요.' },
                { n: '2', c: 'bg-cyan-100 border-cyan-300 text-cyan-800', t: '🎤 질문·대답을 직접 녹음하면 정확도(%)를 알려줘요.' },
                { n: '3', c: 'bg-teal-100 border-teal-300 text-teal-800', t: '게임 시작! 그림 칸에 멈추면 🎡 미션 돌림판을 내가 눌러 돌려요: 🎤 말하기 · 👂 듣고 고르기 · 💬 대답 고르기 · 🧩 문장 만들기 · ✏️ 빈칸 채우기 · 🍀 럭키(코인 2배)' },
                { n: '🪙', c: 'bg-yellow-100 border-yellow-300 text-yellow-800', t: '미션에 성공하면 코인 1개! 코인 3개로 ⚡ 슈퍼 주사위를 쓰면 원하는 숫자만큼 움직여요. 🤖 AI도 코인을 모아 슈퍼 주사위를 써요!' },
                { n: '👫', c: 'bg-pink-100 border-pink-300 text-pink-800', t: "처음 화면에서 '친구와 대결(2명)'을 고르면 두 친구가 한 기기로 번갈아 주사위를 굴리고 미션을 해요." },
                { n: '⬆️', c: 'bg-green-100 border-green-300 text-green-800', t: '초록 사다리 칸에 멈추면 적힌 칸으로 쭉 올라가요! 빨간 미끄럼틀 칸에 멈추면 적힌 칸으로 슝~ 내려가요.' },
                { n: '🏁', c: 'bg-rose-100 border-rose-300 text-rose-800', t: 'FINISH 는 딱 맞게 도착해야 해요. 넘치면 남은 칸만큼 뒤로! 상대에게 잡히면 뒤로 3칸.' },
                { n: '4', c: 'bg-amber-100 border-amber-300 text-amber-800', t: '정확히 말하고 통과하면 ⭐ 별 스티커를 모아요.' },
                { n: '5', c: 'bg-violet-100 border-violet-300 text-violet-800', t: "✏️ '쓰기 활동' 버튼을 누르고, ✏️ 쓰기 표시가 있는 칸을 골라 공책에 질문과 대답을 다 적어보세요!" },
              ].map((s) => (
                <div key={s.n} className={`flex items-start gap-3 p-3 rounded-2xl border-2 ${s.c}`}>
                  <span className="w-8 h-8 shrink-0 rounded-full bg-white border-2 border-current flex items-center justify-center font-black">{s.n}</span>
                  <p className="font-bold text-base md:text-lg leading-snug pt-1">{s.t}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-amber-50 border-2 border-amber-200 rounded-2xl p-3 text-center">
              <p className="font-black text-amber-700 text-sm md:text-base">
                ⭐ 별 스티커는 이 기기에 저장돼요. 로그인 없이 다시 접속해도 남아 있어요!
              </p>
            </div>

            <button
              onClick={closeGuide}
              className="mt-5 w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-white rounded-2xl font-black text-xl transition-all border-b-8 border-cyan-700 active:border-b-0 active:translate-y-2"
            >
              시작할게요! 🎒
            </button>
          </div>
        </div>
      )}

      {previewCell && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[80] p-4 backdrop-blur-sm"
          onClick={closePreview}
        >
          <div
            className="bg-white rounded-[2rem] p-6 md:p-10 max-w-lg w-full text-center shadow-2xl border-8 border-cyan-400 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePreview}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 font-black text-xl flex items-center justify-center z-10"
            >
              ✕
            </button>

            <div className="flex flex-col items-center mb-5">
              <CellImage
                src={previewCell.image}
                alt={previewCell.answer}
                fallbackEmoji={previewCell.emoji}
                className="w-44 h-44 md:w-52 md:h-52 object-contain drop-shadow-md mb-3"
                fallbackClass="text-8xl drop-shadow-md mb-3"
              />
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block text-sm font-black px-3 py-1 rounded-xl shadow-sm border-2 ${UNIT_COLORS[previewCell.unit] || 'text-cyan-700 bg-cyan-50 border-cyan-300'}`}
                >
                  {previewCell.unit}
                </span>
                {stars.has(exprKey(previewCell)) && (
                  <span className="text-sm font-black px-3 py-1 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-700">⭐ 모음</span>
                )}
              </div>
            </div>

            {!writeMode ? (
              <>
                <div className="space-y-3 text-left">
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-xs font-black text-blue-500 uppercase tracking-wide">Question · 질문</p>
                      <button
                        onClick={() => speakText(previewCell.question)}
                        className="shrink-0 text-xs md:text-sm font-black text-blue-700 bg-blue-100 hover:bg-blue-200 border border-blue-300 px-3 py-1 rounded-full transition-colors shadow-sm"
                      >
                        🔊 질문 듣기
                      </button>
                    </div>
                    <div className="nb text-left">
                      <ClickableWords text={previewCell.question} onWord={(w) => { speakText(w); setWordHint({ word: w, meaning: lookupMeaning(w) }); }} />
                    </div>
                  </div>
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="text-xs font-black text-amber-600 uppercase tracking-wide">Answer · 대답</p>
                      <button
                        onClick={() => speakText(previewCell.answer)}
                        className="shrink-0 text-xs md:text-sm font-black text-amber-700 bg-amber-100 hover:bg-amber-200 border border-amber-300 px-3 py-1 rounded-full transition-colors shadow-sm"
                      >
                        🔊 대답 듣기
                      </button>
                    </div>
                    <div className="nb text-left">
                      <ClickableWords text={previewCell.answer} onWord={(w) => { speakText(w); setWordHint({ word: w, meaning: lookupMeaning(w) }); }} />
                    </div>
                  </div>
                </div>

                <p className="text-sm font-bold text-slate-500 mt-3">💡 단어를 누르면 그 단어만 들려주고 한글 뜻이 나와요</p>

                {wordHint && (
                  <div className="mt-2 bg-cyan-50 border-2 border-cyan-200 rounded-xl px-4 py-2 text-left flex items-baseline gap-2">
                    <span className="text-base md:text-lg font-black text-cyan-800">🔤 {wordHint.word}</span>
                    <span className="text-sm font-bold text-cyan-700">{wordHint.meaning ? `· ${wordHint.meaning}` : '· (발음만)'}</span>
                  </div>
                )}

                <div className="mt-5 flex justify-center">
                  <button
                    onClick={() => speakText(`${previewCell.question} ... ${previewCell.answer}`)}
                    className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 text-white rounded-full font-black text-lg shadow-[0_5px_0_0_rgba(8,145,178,1)] active:shadow-none active:translate-y-1 transition-all"
                  >
                    🔊 다시 듣기
                  </button>
                </div>

                {/* 칸별 마이크 녹음 — 질문/대답 각각 채점 */}
                <div className="mt-4 bg-blue-50 border-2 border-blue-200 rounded-2xl p-4">
                  <p className="text-sm md:text-base font-black text-blue-700 mb-3">🎤 직접 말해보고 정확도를 확인해봐요!</p>
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => startPracticeListening('question')}
                      disabled={practiceTarget && practiceTarget !== 'question'}
                      className={`flex-1 max-w-[46%] px-3 py-3 rounded-2xl font-black text-white text-base md:text-lg transition-all shadow-[0_5px_0_0_rgba(0,0,0,0.15)] active:shadow-none active:translate-y-1
                        ${practiceTarget === 'question'
                          ? 'bg-red-500 animate-pulse'
                          : practiceTarget === 'answer'
                            ? 'bg-blue-300 opacity-40 cursor-not-allowed'
                            : 'bg-blue-500 hover:bg-blue-400'}`}
                    >
                      {practiceTarget === 'question' ? '🎙️ 듣는 중...' : '🎤 질문 말하기'}
                    </button>
                    <button
                      onClick={() => startPracticeListening('answer')}
                      disabled={practiceTarget && practiceTarget !== 'answer'}
                      className={`flex-1 max-w-[46%] px-3 py-3 rounded-2xl font-black text-white text-base md:text-lg transition-all shadow-[0_5px_0_0_rgba(0,0,0,0.15)] active:shadow-none active:translate-y-1
                        ${practiceTarget === 'answer'
                          ? 'bg-red-500 animate-pulse'
                          : practiceTarget === 'question'
                            ? 'bg-orange-300 opacity-40 cursor-not-allowed'
                            : 'bg-orange-500 hover:bg-orange-400'}`}
                    >
                      {practiceTarget === 'answer' ? '🎙️ 듣는 중...' : '🎤 대답 말하기'}
                    </button>
                  </div>

                  {practiceTarget && (
                    <p className="text-red-500 font-bold mt-3 animate-pulse">듣고 있어요... 큰 소리로 말해보세요! 🗣️</p>
                  )}

                  {practiceResult && !practiceTarget && (
                    practiceResult.status !== 'ok' ? (
                      <div className="mt-3 bg-white border-2 border-rose-200 rounded-xl p-3 font-black text-rose-500">
                        {practiceMessage(practiceResult)}
                      </div>
                    ) : (
                      <div className={`mt-3 bg-white border-2 rounded-xl p-3 ${practiceResult.passed ? 'border-green-300' : 'border-amber-300'}`}>
                        <p className={`font-black text-base md:text-lg mb-2 ${practiceResult.passed ? 'text-green-600' : 'text-amber-600'}`}>
                          {practiceResult.target === 'question' ? '질문' : '대답'} 정확도 {practiceResult.accuracy}% · {practiceMessage(practiceResult)}
                        </p>
                        <div className="h-4 bg-slate-200 rounded-full overflow-hidden border border-slate-300">
                          <div
                            className={`h-full transition-all duration-500 ${practiceResult.passed ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-amber-300 to-orange-400'}`}
                            style={{ width: `${practiceResult.accuracy}%` }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </>
            ) : (
              (() => {
                const answerSegs = parseForBlanks(previewCell.answer);
                const useSet =
                  blankSet ?? new Set(answerSegs.filter((s) => s.type === 'blank').map((s) => s.idx));
                const renderBlank = (s, i, revealedColor = false) => {
                  const width = `${Math.max(s.core.length + 1, 4)}ch`;
                  if (revealedColor) {
                    return (
                      <span key={i}>
                        {s.pre}
                        <span className="text-green-700 underline decoration-green-400 decoration-4">{s.core}</span>
                        {s.post}
                      </span>
                    );
                  }
                  return (
                    <span key={i} className="inline-flex items-baseline">
                      {s.pre}
                      <span
                        className="inline-block mx-1 border-b-4 border-violet-400 align-baseline"
                        style={{ width, height: '1.1em' }}
                      />
                      {s.post}
                    </span>
                  );
                };
                const renderSeg = (s, i, revealed = false) => {
                  if (s.type !== 'blank') return <span key={i}>{s.text}</span>;
                  if (!useSet.has(s.idx)) return <span key={i}>{`${s.pre}${s.core}${s.post}`}</span>;
                  return renderBlank(s, i, revealed);
                };
                return (
                  <>
                    <p className="text-base font-bold text-violet-700 mb-2">
                      ✏️ 공책에 두 문장을 따라 써보세요 (빈칸은 알맞은 단어로 채우기)
                    </p>

                    <div className="nb border-2 border-violet-200 rounded-2xl text-left">
                      <p>
                        <ClickableWords
                          text={previewCell.question}
                          onWord={(w) => { speakText(w); setWordHint({ word: w, meaning: lookupMeaning(w) }); }}
                        />
                      </p>
                      <p>
                        {answerSegs.map((s, i) => renderSeg(s, i, false))}
                      </p>
                    </div>

                    {writeRevealed && (
                      <div className="mt-4 bg-green-50 border-2 border-green-300 rounded-2xl p-3 text-left">
                        <p className="text-xs font-black text-green-600 uppercase tracking-wide mb-2">정답</p>
                        <div className="nb border border-green-200 rounded-xl text-left">
                          <p>{previewCell.question}</p>
                          <p>{answerSegs.map((s, i) => renderSeg(s, i, true))}</p>
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() => speakText(`${previewCell.question} ... ${previewCell.answer}`)}
                        className="px-4 py-2 text-sm md:text-base bg-cyan-500 hover:bg-cyan-400 text-white rounded-full font-black shadow-[0_4px_0_0_rgba(8,145,178,1)] active:shadow-none active:translate-y-1 transition-all"
                      >
                        🔊 듣기
                      </button>
                      {writeRevealed ? (
                        <button
                          onClick={hideRevealed}
                          className="px-4 py-2 text-sm md:text-base bg-orange-500 hover:bg-orange-400 text-white rounded-full font-black shadow-[0_4px_0_0_rgba(194,65,12,1)] active:shadow-none active:translate-y-1 transition-all"
                        >
                          🙈 가리기
                        </button>
                      ) : (
                        <button
                          onClick={revealWriting}
                          className="px-4 py-2 text-sm md:text-base bg-amber-500 hover:bg-amber-400 text-white rounded-full font-black shadow-[0_4px_0_0_rgba(180,83,9,1)] active:shadow-none active:translate-y-1 transition-all"
                        >
                          👀 답 보기
                        </button>
                      )}
                      <button
                        onClick={reshuffleBlanks}
                        className="px-4 py-2 text-sm md:text-base bg-sky-500 hover:bg-sky-400 text-white rounded-full font-black shadow-[0_4px_0_0_rgba(2,132,199,1)] active:shadow-none active:translate-y-1 transition-all"
                      >
                        🔀 새로 섞기
                      </button>
                      <button
                        onClick={() => setWriteMode(false)}
                        className="px-4 py-2 text-sm md:text-base bg-white border-2 border-slate-300 text-slate-600 hover:bg-slate-50 rounded-full font-black transition-all"
                      >
                        ← 읽기로
                      </button>
                    </div>

                    {wordHint && (
                      <div className="mt-3 bg-cyan-50 border-2 border-cyan-200 rounded-xl px-3 py-2 text-left flex items-baseline gap-2">
                        <span className="text-base font-black text-cyan-800">🔤 {wordHint.word}</span>
                        <span className="text-sm font-bold text-cyan-700">{wordHint.meaning ? `· ${wordHint.meaning}` : '· (발음만)'}</span>
                      </div>
                    )}
                  </>
                );
              })()
            )}
          </div>
        </div>
      )}

      {catchEvent && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[70] p-4 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
          <div className="bg-white rounded-[2rem] p-10 max-w-md w-full text-center shadow-2xl border-8 border-orange-400 transform transition-all scale-100">
            <div className="text-7xl mb-6 animate-bounce">{vsFriend || catchEvent.victim === 'ai' ? '😆' : '😱'}</div>
            <h2 className="text-3xl font-black mb-4 drop-shadow-sm text-orange-600">
              {vsFriend ? `${iconOf(catchEvent.who)} 잡았다!` : catchEvent.victim === 'ai' ? '잡았다!' : '앗, 잡혔다!'}
            </h2>
            <p className="text-xl font-bold text-gray-700 mb-8 whitespace-pre-line">
              {vsFriend
                ? `${nameOf(catchEvent.who)}가 ${nameOf(catchEvent.victim)}를 잡았어요!\n${nameOf(catchEvent.victim)}는 뒤로 ${CATCH_BACK}칸 돌아갑니다.`
                : catchEvent.victim === 'ai'
                ? `내가 AI를 잡았어요!\nAI는 뒤로 ${CATCH_BACK}칸 돌아갑니다.`
                : `AI에게 잡히고 말았어요!\n뒤로 ${CATCH_BACK}칸 돌아갑니다.`}
            </p>
            <button
              onClick={handleCatchClose}
              className="w-full py-4 text-white bg-orange-500 hover:bg-orange-400 rounded-2xl font-black text-2xl transition-transform active:translate-y-2 border-b-8 border-orange-700"
            >
              알겠어요! 👍
            </button>
          </div>
        </div>
      )}

      {actionPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[70] p-4 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
          <div
            className={`bg-white rounded-[2rem] p-10 max-w-md w-full text-center shadow-2xl border-8 ${getActionMessage()?.color} transform transition-all scale-100`}
          >
            {getActionMessage()?.img && (
              <img src={getActionMessage().img} alt="" className="w-36 h-36 mx-auto mb-4 object-contain animate-bounce" />
            )}
            <div className={`text-7xl mb-6 animate-bounce ${getActionMessage()?.img ? 'hidden' : ''}`}>
              {(getActionMessage()?.title.includes('🚀')
                ? '🚀'
                : getActionMessage()?.title.includes('🍌')
                  ? '🍌'
                  : '💤')}
            </div>
            {vsFriend && (
              <div className={`inline-block mb-2 px-4 py-1 rounded-full font-black text-white ${actionPopup.who === 'player' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                {iconOf(actionPopup.who)} {nameOf(actionPopup.who)}
              </div>
            )}
            <h2 className="text-3xl font-black mb-4 drop-shadow-sm">{getActionMessage()?.title}</h2>
            <p className="text-xl font-bold text-gray-700 mb-8">{getActionMessage()?.desc}</p>
            <button
              onClick={handleActionPopupClose}
              className={`w-full py-4 text-white rounded-2xl font-black text-2xl transition-transform active:translate-y-2
                ${
                  actionPopup.action === 'rest'
                    ? 'bg-blue-500 border-b-8 border-blue-700'
                    : actionPopup.action === 'forward2' || actionPopup.action === 'ladder'
                      ? 'bg-green-500 border-b-8 border-green-700'
                      : 'bg-red-500 border-b-8 border-red-700'
                }`}
            >
              알겠어요! 👍
            </button>
          </div>
        </div>
      )}

      {gameState === 'rps' && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-8 max-w-md w-full text-center shadow-2xl border-8 border-cyan-500 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>

            {rpsState === 'idle' && vsFriend && (
              <div className="relative z-10">
                <h2 className="text-3xl font-black mb-3 text-cyan-800">누가 먼저 할까요?</h2>
                <p className="text-cyan-600 font-bold mb-6">두 친구가 진짜 가위바위보를 하고, 이긴 친구를 눌러요!</p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => { setTurn('player'); setGameState('playing'); }} className="py-4 rounded-2xl font-black text-2xl text-white bg-blue-500 border-b-8 border-blue-700 active:border-b-0 active:translate-y-1">{iconOf('player')} 1번 친구 먼저!</button>
                  <button onClick={() => { setTurn('ai'); setGameState('playing'); }} className="py-4 rounded-2xl font-black text-2xl text-white bg-pink-500 border-b-8 border-pink-700 active:border-b-0 active:translate-y-1">{iconOf('ai')} 2번 친구 먼저!</button>
                  <button onClick={() => { setTurn(Math.random() < 0.5 ? 'player' : 'ai'); setGameState('playing'); }} className="py-2 rounded-2xl font-black text-lg text-cyan-700 bg-cyan-50 border-2 border-cyan-300">🎲 랜덤으로 정하기</button>
                </div>
              </div>
            )}

            {rpsState === 'idle' && !vsFriend && (
              <div className="relative z-10">
                <h2 className="text-3xl font-black mb-4 text-cyan-800">누가 먼저 할까요?</h2>
                <p className="text-cyan-600 font-bold mb-8">가위바위보로 먼저 시작할 사람을 정해요!</p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => handleRPS('scissors')}
                    className="text-5xl hover:scale-110 transition-transform bg-white p-5 rounded-2xl border-4 border-cyan-200 shadow-[0_8px_0_0_rgba(165,243,252,1)] active:shadow-none active:translate-y-2"
                  >
                    ✌️
                  </button>
                  <button
                    onClick={() => handleRPS('rock')}
                    className="text-5xl hover:scale-110 transition-transform bg-white p-5 rounded-2xl border-4 border-cyan-200 shadow-[0_8px_0_0_rgba(165,243,252,1)] active:shadow-none active:translate-y-2"
                  >
                    ✊
                  </button>
                  <button
                    onClick={() => handleRPS('paper')}
                    className="text-5xl hover:scale-110 transition-transform bg-white p-5 rounded-2xl border-4 border-cyan-200 shadow-[0_8px_0_0_rgba(165,243,252,1)] active:shadow-none active:translate-y-2"
                  >
                    🖐️
                  </button>
                </div>
              </div>
            )}

            {(rpsState === 'animating' || rpsState === 'result') && (
              <div className="flex flex-col items-center relative z-10">
                <h2 className="text-3xl font-black mb-8 text-amber-500 animate-pulse">가위~ 바위~ 보!</h2>

                <div className="flex justify-center items-center gap-6 mb-8 w-full px-4">
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-slate-500 mb-2 font-bold text-lg">{iconOf('player')} 나</span>
                    <div className="text-6xl bg-blue-50 w-full py-6 rounded-3xl border-4 border-blue-200 shadow-inner">
                      {RPS_EMOJI[playerChoice]}
                    </div>
                  </div>
                  <div className="text-3xl font-black text-slate-300 italic">VS</div>
                  <div className="flex flex-col items-center flex-1">
                    <span className="text-slate-500 mb-2 font-bold text-lg">🤖 AI</span>
                    <div className="text-6xl bg-red-50 w-full py-6 rounded-3xl border-4 border-red-200 shadow-inner">
                      {aiChoice ? RPS_EMOJI[aiChoice] : '❓'}
                    </div>
                  </div>
                </div>

                {rpsState === 'result' && (
                  <div className="text-2xl font-black mt-4 animate-bounce bg-amber-100 py-3 px-6 rounded-full text-amber-800 border-2 border-amber-300 shadow-lg">
                    {rpsResult === 'draw'
                      ? '앗, 비겼다! 다시! 😅'
                      : rpsResult === 'win'
                        ? '🎉 내가 이겼다! 먼저 시작! 🎉'
                        : '😭 AI 승리! AI가 먼저 시작! 😭'}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {showDicePopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-10 max-w-sm w-full text-center shadow-2xl border-8 border-amber-400 transform transition-all scale-110">
            <h2 className="text-3xl font-black mb-12 text-amber-600 drop-shadow-sm">
              {vsFriend ? `${iconOf(turn)} ${nameOf(turn)} 차례!` : turn === 'player' ? `${iconOf('player')} 내 차례!` : '🤖 AI 차례!'}
            </h2>

            <div className="w-32 h-32 relative perspective-1000 mb-12 mx-auto">
              <div
                className="cube-container"
                style={{
                  transform: diceTransform,
                  transition: isRollingDice ? 'transform 1.5s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
                }}
              >
                <div className="dice-face face-front">{renderDots(1)}</div>
                <div className="dice-face face-right">{renderDots(2)}</div>
                <div className="dice-face face-back">{renderDots(3)}</div>
                <div className="dice-face face-left">{renderDots(4)}</div>
                <div className="dice-face face-top">{renderDots(5)}</div>
                <div className="dice-face face-bottom">{renderDots(6)}</div>
              </div>
            </div>

            <div className="h-12 flex items-center justify-center">
              {!isRollingDice && (
                <div className="text-3xl font-black text-cyan-600 animate-pulse bg-cyan-50 px-6 py-2 rounded-full border-2 border-cyan-200 shadow-md">
                  {diceDisplay}칸 이동!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 🎡 미션 돌림판 — 학생이 눌러서 돌려요 */}
      {gameState === 'roulette' && wheel && (() => {
        const R0 = 150;
        const pt = (deg, r) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return [R0 + r * Math.cos(rad), R0 + r * Math.sin(rad)];
        };
        const res = wheel.result !== null ? WHEEL[wheel.result] : null;
        return (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-gradient-to-b from-indigo-50 to-white rounded-[2rem] p-5 md:p-8 max-w-lg w-full text-center shadow-2xl border-8 border-fuchsia-400">
              {vsFriend && (
                <div className={`inline-block mb-2 px-4 py-1 rounded-full font-black text-white ${turn === 'player' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                  {iconOf(turn)} {nameOf(turn)} 차례
                </div>
              )}
              <h2 className="text-2xl md:text-3xl font-black text-fuchsia-600 mb-1">🎡 미션 돌림판!</h2>
              <p className="font-bold text-slate-500 mb-3">{wheel.spinning ? '빙글빙글~ 무엇이 나올까요?' : res ? '' : '가운데 버튼을 눌러 돌려요!'}</p>

              <div className="relative mx-auto w-[290px] h-[290px] md:w-[340px] md:h-[340px] mt-4">
                {/* 받침 테두리 */}
                <div className="absolute -inset-2 rounded-full bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-600 shadow-[0_10px_25px_rgba(0,0,0,0.35)]" />
                {/* ▼ 바늘 — 못(페그)에 걸릴 때마다 덜컹 */}
                <div
                  ref={pointerRef}
                  className="absolute left-1/2 -top-6 z-20"
                  style={{ transform: 'translateX(-50%)', transformOrigin: '50% 18px' }}
                >
                  <svg width="44" height="62" viewBox="0 0 44 62" className="drop-shadow-[0_3px_3px_rgba(0,0,0,0.4)]">
                    <defs>
                      <linearGradient id="ptr" x1="0" x2="1">
                        <stop offset="0" stopColor="#f43f5e" />
                        <stop offset="1" stopColor="#be123c" />
                      </linearGradient>
                    </defs>
                    <path d="M22 60 L6 22 A17 17 0 1 1 38 22 Z" fill="url(#ptr)" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
                    <circle cx="22" cy="18" r="6" fill="#fde047" stroke="#fff" strokeWidth="2" />
                  </svg>
                </div>
                <svg
                  ref={wheelSvgRef}
                  viewBox="0 0 300 300"
                  className="relative w-full h-full"
                  style={{ transform: `rotate(${wheelRot.current}deg)`, willChange: 'transform' }}
                >
                  <defs>
                    <radialGradient id="sliceShade" cx="50%" cy="50%" r="50%">
                      <stop offset="0.35" stopColor="#fff" stopOpacity="0.25" />
                      <stop offset="1" stopColor="#000" stopOpacity="0.12" />
                    </radialGradient>
                  </defs>
                  <circle cx="150" cy="150" r="149" fill="#6d28d9" />
                  {WHEEL.map((w, i) => {
                    const a0 = i * WHEEL_SLICE;
                    const a1 = a0 + WHEEL_SLICE;
                    const [x0, y0] = pt(a0, 140);
                    const [x1, y1] = pt(a1, 140);
                    const mid = a0 + WHEEL_SLICE / 2;
                    const hit = res && wheel.result === i;
                    const d = `M150 150 L${x0} ${y0} A140 140 0 0 1 ${x1} ${y1} Z`;
                    return (
                      <g key={i} opacity={res && !hit ? 0.35 : 1}>
                        <path d={d} fill={w.color} />
                        <path d={d} fill="url(#sliceShade)" />
                        {hit && <path d={d} fill="none" stroke="#fef08a" strokeWidth="7" className="animate-pulse" />}
                        <g transform={`rotate(${mid} 150 150)`}>
                          <circle cx="150" cy="62" r="25" fill="#fff" opacity="0.35" />
                          <text x="150" y="64" textAnchor="middle" dominantBaseline="middle" fontSize="34">{w.icon}</text>
                        </g>
                      </g>
                    );
                  })}
                  {/* 칸 사이 하얀 선 */}
                  {WHEEL.map((_, i) => {
                    const [x, y] = pt(i * WHEEL_SLICE, 140);
                    return <line key={`l${i}`} x1="150" y1="150" x2={x} y2={y} stroke="#fff" strokeWidth="3" />;
                  })}
                  <circle cx="150" cy="150" r="140" fill="none" stroke="#fff" strokeWidth="3" />
                  {/* 바늘이 걸리는 금색 못 */}
                  {WHEEL.map((_, i) => {
                    const [x, y] = pt(i * WHEEL_SLICE, 140);
                    return <circle key={`p${i}`} cx={x} cy={y} r="6" fill="#fbbf24" stroke="#fff" strokeWidth="2" />;
                  })}
                  {/* 반짝 전구 */}
                  {WHEEL.map((_, i) => {
                    const [x, y] = pt(i * WHEEL_SLICE + WHEEL_SLICE / 2, 146);
                    return <circle key={`b${i}`} cx={x} cy={y} r="3" fill="#fff" className={wheel.spinning ? 'animate-pulse' : ''} />;
                  })}
                </svg>
                {/* 유리 반사광 (돌지 않아요) */}
                <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.45),rgba(255,255,255,0)_45%)]" />
                <button
                  onClick={spinWheel}
                  disabled={wheel.spinning || wheel.result !== null}
                  className={`absolute inset-0 m-auto w-[76px] h-[76px] md:w-[86px] md:h-[86px] rounded-full border-[5px] border-amber-200 font-black text-white text-lg shadow-[0_6px_0_0_rgba(0,0,0,0.25)] z-10 transition-all ${
                    wheel.spinning || wheel.result !== null ? 'bg-gradient-to-b from-slate-400 to-slate-500' : 'bg-gradient-to-b from-rose-400 to-rose-600 hover:scale-105 active:translate-y-1 animate-pulse'
                  }`}
                >
                  {wheel.spinning ? '🌀' : wheel.result !== null ? '⭐' : 'START!'}
                </button>
              </div>

              {/* 돌림판 그림 설명 */}
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {WHEEL.filter((w, i, arr) => arr.findIndex((x) => x.key === w.key) === i).map((w) => (
                  <span
                    key={w.key}
                    className="text-xs md:text-sm font-black text-white px-2.5 py-1 rounded-full shadow-sm"
                    style={{ backgroundColor: w.color }}
                  >
                    {w.icon} {w.label}
                  </span>
                ))}
              </div>

              <div className="h-12 mt-2 flex items-center justify-center">
                {res && (
                  <p className="text-2xl md:text-3xl font-black text-fuchsia-700 animate-bounce">
                    {res.icon} {res.key === 'lucky' ? '럭키! 성공하면 코인 2배!' : `${res.label}!`}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* 👂 💬 🧩 미션 */}
      {gameState === 'mission' && mission && (() => {
        const info = MISSION_TYPES.find((m) => m.key === mission.type);
        const c = mission.cell;
        return (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] p-5 md:p-8 max-w-2xl w-full text-center shadow-2xl border-8 border-fuchsia-400 max-h-[94vh] overflow-y-auto">
              <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                {vsFriend && (
                  <span className={`text-white font-black px-3 py-1 rounded-full ${turn === 'player' ? 'bg-blue-500' : 'bg-pink-500'}`}>{iconOf(turn)} {nameOf(turn)}</span>
                )}
                <span className={`${info.color} text-white font-black px-4 py-1 rounded-full text-lg`}>{info.icon} {info.name}</span>
                <span className={`text-sm font-black px-3 py-1 rounded-xl border-2 ${UNIT_COLORS[c.unit] || ''}`}>{c.unit}</span>
                {mission.lucky && <span className="text-sm font-black px-3 py-1 rounded-xl bg-green-100 border-2 border-green-400 text-green-700">🍀 코인 ×2</span>}
              </div>
              <p className="font-bold text-slate-500 mb-4">{info.desc}</p>

              {mission.type === 'blank' && (
                <>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <CellImage src={c.image} alt="" fallbackEmoji={c.emoji} className="w-28 h-28 md:w-36 md:h-36 object-contain" fallbackClass="text-7xl" />
                    <div className="text-left">
                      <p className="text-xs font-black text-blue-500">Question</p>
                      <div className="nb nb-sm mb-1">{c.question}</div>
                      <button onClick={() => speakText(c.question)} className="mt-2 text-sm font-black text-blue-700 bg-blue-100 border border-blue-300 px-3 py-1 rounded-full">🔊 질문 듣기</button>
                    </div>
                  </div>
                  <div className="nb border-4 border-rose-200 rounded-2xl mb-4 text-center">
                    {mission.segs.map((g, i) => {
                      if (g.type !== 'blank') return <span key={i}>{g.text}</span>;
                      if (g.idx !== mission.targetIdx) return <span key={i}>{`${g.pre}${g.core}${g.post}`}</span>;
                      return (
                        <span key={i}>
                          {g.pre}
                          {mission.done ? (
                            <span className="text-green-600">{g.core}</span>
                          ) : (
                            <span className="inline-block min-w-[3.5ch] text-center text-rose-400 bg-rose-100/70 rounded">?</span>
                          )}
                          {g.post}
                        </span>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {mission.options.map((w) => (
                      <button
                        key={w}
                        onClick={() => pickBlank(w)}
                        disabled={!!mission.done}
                        className={`rounded-xl border-4 border-b-8 transition-all ${
                          mission.wrong === w ? 'border-slate-200 opacity-30 line-through' : 'border-rose-400 hover:-translate-y-0.5 active:translate-y-1 active:border-b-4'
                        }`}
                      >
                        <span className="nb nb-chip">{w}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {mission.type === 'listen' && (
                <>
                  <button
                    onClick={() => speakText(`${c.question} ... ${c.answer}`)}
                    className="mb-5 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full font-black text-xl shadow-[0_5px_0_0_rgba(4,120,87,1)] active:shadow-none active:translate-y-1"
                  >
                    🔊 다시 듣기
                  </button>
                  <div className="grid grid-cols-3 gap-3">
                    {mission.options.map((o) => {
                      const right = mission.done && o.image === c.image;
                      const wrong = mission.wrong === o.image;
                      return (
                        <button
                          key={o.image}
                          onClick={() => pickListen(o)}
                          className={`rounded-2xl border-4 p-2 bg-white transition-all hover:-translate-y-1 ${
                            right ? 'border-green-500 ring-4 ring-green-300' : wrong ? 'border-rose-400 opacity-40' : 'border-slate-200 hover:border-emerald-400'
                          }`}
                        >
                          <CellImage src={o.image} alt="" fallbackEmoji={o.emoji} className="w-full aspect-square object-contain" fallbackClass="text-6xl aspect-square" />
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {mission.type === 'choose' && (
                <>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <CellImage src={c.image} alt="" fallbackEmoji={c.emoji} className="w-32 h-32 md:w-40 md:h-40 object-contain" fallbackClass="text-7xl" />
                    <div className="text-left">
                      <p className="text-xs font-black text-blue-500">Question</p>
                      <div className="nb nb-sm mb-1">{c.question}</div>
                      <button onClick={() => speakText(c.question)} className="mt-2 text-sm font-black text-blue-700 bg-blue-100 border border-blue-300 px-3 py-1 rounded-full">🔊 질문 듣기</button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {mission.options.map((a) => {
                      const right = mission.done && a === c.answer;
                      const wrong = mission.wrong === a;
                      return (
                        <button
                          key={a}
                          onClick={() => pickChoose(a)}
                          className={`w-full p-1 rounded-2xl border-4 transition-all text-left ${
                            right ? 'border-green-500 ring-4 ring-green-200' : wrong ? 'border-rose-300 opacity-40 line-through' : 'border-amber-300 hover:border-amber-500 hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="nb nb-sm">{a}</div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {mission.type === 'order' && (
                <>
                  <div className="flex items-center justify-center gap-4 mb-3">
                    <CellImage src={c.image} alt="" fallbackEmoji={c.emoji} className="w-28 h-28 md:w-32 md:h-32 object-contain" fallbackClass="text-7xl" />
                    <div className="text-left">
                      <p className="text-xs font-black text-blue-500">Question</p>
                      <div className="nb nb-sm mb-1">{c.question}</div>
                      <button onClick={() => speakText(c.question)} className="mt-2 text-sm font-black text-blue-700 bg-blue-100 border border-blue-300 px-3 py-1 rounded-full">🔊 질문 듣기</button>
                    </div>
                  </div>
                  <div className={`nb rounded-2xl border-4 border-dashed mb-4 text-center ${mission.done === 'ok' ? 'border-green-400' : 'border-violet-300'}`}>
                    {mission.done === 'fail' ? (
                      <span className="text-green-600">{mission.sentence}</span>
                    ) : mission.picked.length ? (
                      <span className={mission.done === 'ok' ? 'text-green-600' : ''}>{mission.picked.map((p) => p.w).join(' ')}</span>
                    ) : (
                      <span className="nb-hint">낱말 카드를 순서대로 눌러요 👇</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {mission.chips.map((ch) => {
                      const used = mission.picked.some((p) => p.id === ch.id);
                      return (
                        <button
                          key={ch.id}
                          onClick={() => pickChip(ch)}
                          disabled={used || !!mission.done}
                          className={`rounded-xl border-4 border-b-8 transition-all ${
                            used ? 'border-slate-200 opacity-30' : 'border-violet-400 hover:-translate-y-0.5 active:translate-y-1 active:border-b-4'
                          }`}
                        >
                          <span className="nb nb-chip">{ch.w}</span>
                        </button>
                      );
                    })}
                  </div>
                  {!mission.done && mission.picked.length > 0 && (
                    <button onClick={() => setMission({ ...mission, picked: [] })} className="mt-3 text-sm font-black text-slate-500 bg-slate-100 px-4 py-1 rounded-full">↩️ 다시 놓기</button>
                  )}
                </>
              )}

              <div className="h-12 mt-4 flex items-center justify-center">
                {mission.done === 'ok' && <p className="text-2xl font-black text-green-600 animate-bounce">🎉 Excellent! 🪙 +{mission.lucky ? 2 : 1}</p>}
                {mission.done === 'fail' && <p className="text-xl font-black text-amber-600">정답을 확인해요! 다음엔 할 수 있어요 💪</p>}
                {!mission.done && mission.tries === 1 && <p className="text-xl font-black text-rose-500">앗! 한 번 더 해볼까요? 🙂</p>}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ⚡ 슈퍼 주사위 숫자 고르기 */}
      {superPicker && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[65] p-4 backdrop-blur-sm" onClick={() => setSuperPicker(false)}>
          <div className="bg-white rounded-[2rem] p-6 md:p-8 max-w-md w-full text-center shadow-2xl border-8 border-fuchsia-400" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-3xl font-black text-fuchsia-600 mb-2">⚡ 슈퍼 주사위</h2>
            <p className="font-bold text-slate-500 mb-5">코인 {SUPER_DICE_COST}개로 원하는 숫자를 골라요! 사다리 칸을 노려 볼까요? 🟩</p>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <button
                  key={n}
                  onClick={() => useSuperDice(n)}
                  className="text-4xl font-black py-4 rounded-2xl bg-fuchsia-50 border-4 border-fuchsia-300 text-fuchsia-700 hover:bg-fuchsia-100 active:translate-y-1"
                >
                  {n}
                  <span className="block text-xs font-bold text-slate-400">→ {(() => { const m = planMove(turn === 'ai' ? aiPos : playerPos, n); return m.bounceTo ?? m.newPos; })()}번</span>
                </button>
              ))}
            </div>
            <button onClick={() => setSuperPicker(false)} className="mt-5 text-slate-500 font-black bg-slate-100 px-5 py-2 rounded-full">취소</button>
          </div>
        </div>
      )}

      {gameState === 'speaking' && currentTask && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-6 md:p-10 max-w-lg w-full text-center shadow-2xl border-8 border-blue-400 max-h-[94vh] overflow-y-auto">
            {vsFriend && (
              <div className={`inline-block mb-3 px-4 py-1 rounded-full font-black text-white ${turn === 'player' ? 'bg-blue-500' : 'bg-pink-500'}`}>
                {iconOf(turn)} {nameOf(turn)} 차례 · 🎤 말하기
              </div>
            )}
            {currentTask.mode === 'qna' ? (
              <div className="mb-6 bg-blue-50 p-6 rounded-3xl border-2 border-blue-100 relative">
                <div className="flex justify-center items-center gap-4 mb-4">
                  <CellImage
                    src={currentTask.cell.image}
                    alt={currentTask.answer}
                    fallbackEmoji={currentTask.cell.emoji}
                    className="w-40 h-40 md:w-44 md:h-44 object-contain drop-shadow-md"
                    fallbackClass="text-8xl drop-shadow-md"
                  />
                  <span className={`text-sm font-black px-3 py-1 rounded-xl shadow-sm border-2 ${UNIT_COLORS[currentTask.cell.unit] || 'text-blue-600 bg-white border-blue-200'}`}>
                    {currentTask.cell.unit}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-800 leading-snug">
                  그림에 맞는 <span className="text-blue-600 border-b-4 border-blue-300">질문</span>과{' '}
                  <span className="text-blue-600 border-b-4 border-blue-300">대답</span>을<br />
                  모두 말해보세요!
                </h3>
                <button
                  onClick={() => speakText(`${currentTask.question} ... ${currentTask.answer}`)}
                  className="mt-4 text-sm text-blue-600 bg-white border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded-full transition-colors font-bold shadow-sm"
                >
                  🔊 들어보며 연습하기
                </button>
              </div>
            ) : (
              <div className="mb-6 bg-blue-50 p-6 rounded-3xl border-2 border-blue-100 relative">
                <div className="flex justify-center items-center gap-4 mb-4">
                  <CellImage
                    src={currentTask.cell.image}
                    alt={currentTask.answer}
                    fallbackEmoji={currentTask.cell.emoji}
                    className="w-40 h-40 md:w-44 md:h-44 object-contain drop-shadow-md"
                    fallbackClass="text-8xl drop-shadow-md"
                  />
                  <span className={`text-sm font-black px-3 py-1 rounded-xl shadow-sm border-2 ${UNIT_COLORS[currentTask.cell.unit] || 'text-blue-600 bg-white border-blue-200'}`}>
                    {currentTask.cell.unit}
                  </span>
                </div>
                {currentTask.cell.say === 'q' ? (
                  <>
                    <p className="text-blue-500 font-bold mb-2 uppercase tracking-wide">🙋 그림을 보고 제안해 보세요!</p>
                    <div className="nb text-center mx-auto">How about ~ing?</div>
                  </>
                ) : (
                  <>
                    <p className="text-blue-500 font-bold mb-2 uppercase tracking-wide">{vsFriend ? '🔊 질문:' : '🤖 AI 친구의 질문:'}</p>
                    <div className="nb text-center mx-auto">{currentTask.question}</div>
                    <button
                      onClick={() => speakText(currentTask.question)}
                      className="mt-4 text-sm text-blue-600 bg-white border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded-full transition-colors font-bold shadow-sm"
                    >
                      🔊 질문 다시 듣기
                    </button>
                  </>
                )}
              </div>
            )}

            <div className="mb-8">
              <p className="text-lg font-bold text-slate-600 mb-4">
                {currentTask.mode === 'qna'
                  ? '마이크를 누르고 질문과 대답을 모두 말해보세요!'
                  : currentTask.cell.say === 'q'
                    ? '마이크를 누르고 영어로 제안해 보세요!'
                    : '마이크를 누르고 영어로 대답하세요!'}
              </p>
              <button
                onClick={startListening}
                disabled={isListening || feedback.includes('Excellent') || feedback.includes('잘했어요')}
                className={`w-24 h-24 rounded-full text-4xl shadow-[0_8px_0_0_rgba(0,0,0,0.15)] flex items-center justify-center mx-auto transition-all
                  ${isListening ? 'bg-red-500 text-white animate-pulse shadow-none translate-y-2' : 'bg-green-500 text-white hover:bg-green-400 active:shadow-none active:translate-y-2'}`}
              >
                {isListening ? '🎙️' : '🎤'}
              </button>

              {isListening && <p className="text-red-500 font-bold mt-6 animate-pulse">듣고 있어요... 🗣️</p>}

              <div className="mt-5 flex justify-center">
                <button
                  onClick={() => speakText(currentTask.cell.say === 'q' ? currentTask.question : currentTask.answer)}
                  className="text-sm text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 px-4 py-2 rounded-full transition-colors font-bold shadow-sm"
                >
                  🔊 정답 미리 듣기
                </button>
              </div>

              {feedback && (
                <div
                  className={`mt-4 text-xl font-black py-3 px-4 rounded-xl border-2 ${feedback.includes('정답') || feedback.includes('잘했어요') ? 'text-green-700 bg-green-100 border-green-300' : 'text-rose-600 bg-rose-50 border-rose-200'}`}
                >
                  {feedback}
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={skipSpeaking}
                className="text-slate-400 text-sm font-bold hover:text-slate-600 bg-slate-100 px-3 py-1 rounded-lg"
              >
                PASS (선생님용)
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === 'aiSpeaking' && currentTask && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-6 md:p-10 max-w-lg w-full text-center shadow-2xl border-8 border-red-400">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-red-100 rounded-full border-4 border-red-500 flex items-center justify-center text-6xl mb-4 shadow-lg animate-bounce overflow-hidden">
                <CellImage src={AI_FRIEND_IMG} alt="AI 친구" fallbackEmoji="🤖" className="w-full h-full object-cover" fallbackClass="text-6xl" />
              </div>
              <h2 className="text-2xl font-black text-red-600 uppercase tracking-widest">🤖 AI의 차례입니다!</h2>
            </div>

            <div className="mb-6 bg-slate-50 p-6 rounded-3xl border-2 border-slate-200 relative">
              <div className="flex justify-center items-center gap-4 mb-6 opacity-60">
                <CellImage
                  src={currentTask.cell.image}
                  alt={currentTask.answer}
                  fallbackEmoji={currentTask.cell.emoji}
                  className="w-28 h-28 object-contain"
                  fallbackClass="text-7xl"
                />
                <span className="text-sm font-black text-slate-500 border-2 border-slate-300 px-3 py-1 rounded-xl">
                  {currentTask.cell.unit}
                </span>
              </div>

              <div className="bg-white p-6 rounded-2xl border-2 border-red-200 shadow-md relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-t-2 border-l-2 border-red-200 rotate-45"></div>
                {aiSpeechText.startsWith('"') ? (
                  <div className="nb nb-sm text-center">{aiSpeechText.replace(/^"|"$/g, '')}</div>
                ) : (
                  <p className="text-2xl font-black text-slate-800 transition-all duration-300">{aiSpeechText}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {gameState === 'finished' && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] p-10 max-w-md w-full text-center shadow-2xl border-8 border-amber-400">
            <div className="text-8xl mb-6 animate-bounce">🏆</div>
            <h2 className="text-4xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-500">
              {vsFriend
                ? `${playerPos >= board.length - 1 ? `${iconOf('player')} 1번 친구` : `${iconOf('ai')} 2번 친구`}의 승리!`
                : playerPos >= board.length - 1 ? '나의 승리!' : 'AI의 승리!'}
            </h2>
            <p className="text-lg font-bold text-slate-500 mb-8">정말 멋진 게임이었어요!</p>
            <button
              onClick={resetGame}
              className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-white rounded-2xl font-black text-2xl transition-transform border-b-8 border-amber-600 active:border-b-0 active:translate-y-2"
            >
              다시 게임하기 🔄
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
