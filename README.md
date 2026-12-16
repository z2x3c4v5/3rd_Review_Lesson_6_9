# 🎒 3학년 6~9단원 주요표현 보드게임 with Writing

▶ 게임 바로가기: https://z2x3c4v5.github.io/3rd_Review_Lesson_6_9/

`3rd_Review_6_8_` 보드게임과 같은 형식(React + Vite + Tailwind)에 **9단원 색깔**을 더해 6~9단원을 한 번에 복습하는 보드게임입니다.

| 단원 | 주요 표현 | 칸 수(표현) |
|------|-----------|------------|
| 6단원 Can you ~? | `Can you swim?` / `Yes, I can.` / `No, I can't.` | 10 |
| 7단원 Do you have ~? | `Do you have a ruler?` / `Yes, I do. I have a ruler.` / `No, I don't. I don't have a lunch box.` (ruler · lunch box · slime · pencil 포함) | 12 |
| 8단원 기분 · 나이 | `How are you today?` / `I'm happy.` (happy · sad · angry · hungry · tired)<br>`How old are you?` / `I'm ten years old.` · `Happy birthday!` / `Thank you.` | 11 |
| 9단원 What color is it? | `What color is it?` / `It's red.` / `It's black. I like black.` (black · white · yellow · blue · green · red · purple · orange) | 8 |

## 보드
- 6×6 = 36칸 (START + 그림칸 24 + 찬스칸 4 + 사다리 3 + 미끄럼틀 3 + FINISH), 뱀 모양으로 진행
- 로비에서 복습할 단원을 켜고 끌 수 있어요 (최소 2개). 4단원 모두 켜면 단원당 6칸
- 대답만 하기 / 질문&대답 같이 모드, 🎤 음성 인식 채점, ⭐ 별 스티커(기기에 저장), ✏️ 쓰기 활동(단원별 3칸, 4선 공책 빈칸 채우기)
- 🤖 **AI와 대결 (1명)** : 가위바위보로 순서 정하기 → 주사위 → AI 친구와 대결
- 👫 **친구와 대결 (2명)** : 한 화면에서 👦 1번 친구 ↔ 👧 2번 친구가 번갈아 주사위 · 돌림판 · 미션 (코인·슈퍼 주사위·잡기 모두 각자)
  - 🐾 시작 전에 각자 **말 캐릭터**를 골라요 (🤖 AI 대결에서도 내 말을 고를 수 있어요) (👦 👧 🐰 🐻 🐱 🐶 🦊 🐼 🐸 🦁 🦄 🐧, 같은 말은 못 골라요)
- 🐾 말은 한 칸씩 **총! 총! 총!** 폴짝 뛰며 이동해요 (칸마다 통통 소리)
- 🎲 **보드 랜덤으로 하기** : 누를 때마다 그림·순서와 사다리·미끄럼틀·찬스칸 자리까지 모두 새로 바뀌어요 (사다리·미끄럼틀은 5~10칸, 도착 칸은 항상 그림칸) · 📌 기본 보드로 되돌리기
- 🎡 **미션 돌림판** : 그림 칸에 멈추면 돌림판이 나오고, 학생이 가운데 **START!** 를 눌러 돌려요 (8칸)
  - 실제 돌림판처럼 처음엔 빠르게, 마지막엔 천천히 멈추고 칸 경계의 금색 못을 지날 때마다 딸깍 소리와 함께 바늘이 덜컹거려요. 멈추는 위치도 칸 안에서 매번 조금씩 달라요
  - 🎤 말하기 (음성 인식) · 👂 듣고 그림 고르기 · 💬 대답 고르기 · 🧩 문장 만들기 · ✏️ 빈칸 채우기 · 🍀 럭키 ×2 (미션 무작위, 성공하면 코인 2개)
  - 고르기·만들기·빈칸 미션은 2번까지 도전, 틀리면 정답을 보여 줘요
- 🪙 **코인** : 미션에 성공하면 코인 +1 → 🪙3개로 ⚡ **슈퍼 주사위** (1~6 중 원하는 숫자로 이동)
- 🤖 **AI도 코인** : AI는 미션 답을 항상 맞혀 코인을 모으고, 3개가 되면 슈퍼 주사위로 FINISH › 사다리 › 나 잡기 순서로 노려요
- AI 차례는 짧게 (기다리는 시간 줄임)
- 📓 **영어는 모두 영어 공책(4선) 위에** : 그림 설명, 질문·대답, 미션 보기와 낱말 카드, 빈칸 문장, AI 말풍선, 쓰기 활동 모두 Meet My Friends 와 같은 4선 공책 + Andika 글꼴
- 🟩 **사다리 칸** 3개 (1→10, 13→22, 27→32) · 🟥 **미끄럼틀 칸** 3개 (8→3, 28→19, 34→25) — 보드에 선을 긋지 않고 Canva 그림이 있는 특별 칸으로 표시 (`src/App.jsx` 의 `LADDERS` · `SLIDES`)
- 🏁 **FINISH 는 딱 맞게** : 주사위가 넘치면 FINISH 까지 간 뒤 남은 칸만큼 뒤로
- 😆 **잡기** : 상대 말이 있는 칸에 멈추면 상대는 **뒤로 3칸** (출발선까지 가지 않아요)

## 그림
- **6단원, 7단원(펜·지우개 등)** : `3rd_Review_6_8_` 그림 그대로
- **8단원 기분·나이** : *Meet My Friends* (`3rd_6th_8th_Project`) 의 Canva AI 친구 그림에서 표정을 잘라 사용 (나이는 숫자 배지)
- **AI 상대 말** : Meet My Friends 친구 얼굴
- **7단원 ruler(Yes)·lunch box·slime, 8단원 Happy birthday, 9단원 색깔 8장, 사다리·미끄럼틀 칸** : Canva AI 로 새로 생성 (기존 곰돌이 스티커와 같은 스타일)

## 실행 · 배포
```bash
npm install
npm run dev
```
`main` 브랜치에 올리면 `.github/workflows/deploy.yml` 이 GitHub Pages 로 자동 배포합니다. (Settings → Pages → Source: GitHub Actions)

표현을 바꾸려면 `src/App.jsx` 맨 위의 `UNIT_POOLS` 만 고치면 됩니다.
