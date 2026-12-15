# react-ts-starter

React + Vite + TypeScript + Tailwind CSS + shadcn/ui + lucide-react 시작 템플릿

## 다른 컴퓨터에서 처음 작업할 때

### 1. 설치와 실행

~~~bash
npm install
npm run dev
~~~

- node_modules는 저장소에 없으므로 npm install은 반드시 한다
- Playwright를 넣었다면 npx playwright install도 실행한다
- .env가 필요하면 .env.example을 복사해 만들고 실제 값을 넣는다

### 2. VS Code 확장 설치

프로젝트를 VS Code로 열면 오른쪽 아래에 추천 확장 설치 알림이 뜬다. 설치를 누른다.
알림이 안 뜨면 확장 탭(Ctrl + Shift + X)에서 검색해 설치한다.

- Tailwind CSS IntelliSense (Tailwind Labs)
- ESLint (Microsoft)
- Prettier - Code formatter (Prettier)

### 3. VS Code 설정

이 프로젝트에서는 .vscode/settings.json이 자동 적용되므로 따로 할 일이 없다.
다른 프로젝트에도 같은 설정을 쓰려면 Ctrl + Shift + P → Preferences: Open User Settings (JSON)을 열고 아래 줄을 추가한다.

~~~json
{
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.detectIndentation": false,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.preferences.importModuleSpecifier": "non-relative",
  "files.autoSave": "onFocusChange"
}
~~~

설정을 바꾼 뒤에는 VS Code를 완전히 끄고 다시 켠다.

## 들어 있는 설정

- 경로 별칭: @/ 는 src를 가리킨다 (tsconfig.app.json, tsconfig.json, vite.config.ts)
- Tailwind CSS: @tailwindcss/vite 플러그인, src/index.css의 @import "tailwindcss"
- shadcn/ui: Neutral, Radix. 컴포넌트는 npx shadcn@latest add button 처럼 필요할 때 추가한다
- lucide-react: 아이콘
- ESLint: src/components/ui는 검사에서 뺀다
- Prettier: 세미콜론 없음, 작은따옴표 (.prettierrc)

## 자주 쓰는 단축키

- Shift + Alt + F: 문서 전체 정렬
- Shift + Alt + O: 안 쓰는 import 정리
- Ctrl + . : 빨간 줄에서 빠른 수정(자동 import 등)
- Ctrl + Shift + 5: 터미널 분할