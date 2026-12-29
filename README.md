# 희쌤의 안전 관련만 있는 건 아닌 퀴즈 게임

23개 학급, 20문제, 개별 배점, 수동 정답 공개, 용암 발판 연출, 학년별 순위.

## 1. GitHub에 올리고 시연하기

1. GitHub에서 새 repository(예: `school-quiz`)를 만듭니다.
2. 압축을 풀고 **quiz-game 폴더 안의 파일들**을 저장소 최상위에 올립니다. `index.html`이 최상위에 있어야 합니다.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.
4. Pages 주소가 생기면 `https://본인계정.github.io/school-quiz/?demo#home` 으로 접속합니다. Netlify에 GitHub 저장소를 연결해도 됩니다. 빌드 명령 없음, publish directory는 `.`.
5. 시연 모드는 Firebase 없이 같은 브라우저의 여러 탭에서만 동작합니다. 관리자, 송출, 학생 화면을 각각 새 탭에 열어 보세요. 첫 번째 문제는 샘플이고 나머지는 비어 있습니다. 편집기에서 문제를 채우고 서버에 저장 버튼을 누르면 시연 데이터에 저장됩니다.

시연 모드에서 새 탭을 기존 탭의 링크로 열면 세션 ID가 복제될 수 있습니다. 여러 학급을 시연하려면 주소를 복사해 별도의 빈 탭에 직접 붙여넣으세요. 여러 기기 사이에는 시연 데이터가 공유되지 않습니다.

## 2. 실제 스마트폰 실시간 참여: Firebase 최초 설정 (필수)

Firebase 콘솔: https://console.firebase.google.com/

1. 프로젝트 만들기. Google Analytics는 선택 사항입니다.
2. 프로젝트 개요에서 웹 앱(</>) 등록. SDK 구성 객체의 `apiKey`, `authDomain`, `databaseURL`, `projectId`, `appId`를 `firebase-config.js`에 붙여넣습니다. databaseURL은 3단계에서 생성한 실제 주소로 입력하세요.
3. Build → Realtime Database → 데이터베이스 만들기 → 지역 선택 → 잠금 모드. Firestore가 아니라 **Realtime Database**입니다.
4. Authentication → 시작하기 → Sign-in method에서 이메일/비밀번호와 익명 로그인을 각각 활성화합니다.
5. Authentication → Users → Add user에서 방송 관리자 이메일/비밀번호를 생성합니다. 생성된 사용자의 UID를 복사합니다.
6. `firebase-config.js`의 `ADMIN_UID`와 `database.rules.json`의 모든 `YOUR_ADMIN_UID`를 동일한 UID로 교체합니다. 이메일이나 비밀번호를 소스 파일에 넣지 마세요.
7. Realtime Database → Rules에서 `database.rules.json` 전체 내용을 붙여넣고 게시합니다. 파일을 GitHub에 올리는 것만으로는 규칙이 적용되지 않습니다. 공개 테스트 모드로 운영하지 마세요.
8. Authentication → Settings → Authorized domains에 GitHub Pages의 호스트(예: `username.github.io`) 또는 Netlify 호스트를 추가합니다.
9. 수정한 `firebase-config.js`와 `database.rules.json`을 GitHub에 올립니다. Firebase 웹 구성은 공개 클라이언트 설정이며, 실제 권한은 Authentication과 Database Rules가 제한합니다. 서비스 계정 키, 비밀번호 등은 절대 올리지 마세요.
10. `?demo` 없이 실제 웹 주소로 접속합니다. `#admin` 또는 `#editor`에서 생성한 관리자 계정으로 로그인합니다. 학생은 익명 로그인됩니다.

## 3. 행사 진행

- 편집기 `#editor`: 문제 텍스트/보기/정답/해설/배점, 사진 업로드·붙여넣기, 요소 드래그 이동 및 크기 조절, 텍스트 색·크기·굵기, 순서 변경, 복제·비우기, 미리보기, JSON 백업/복원. **서버에 저장**을 눌러야 실제 게임에 반영됩니다. 기기 임시 저장은 브라우저 저장 공간 제한이 있으므로 사진이 많으면 JSON 백업을 이용하세요. PPT는 슬라이드를 PNG/JPG로 내보내 자유 편집형에 삽입합니다. PPTX 직접 가져오기는 미지원입니다.
- 관리자 `#admin`: 새 게임 초기화 → 송출 화면 열기 → QR코드 송출 → 학생 입장 확인 → 문제 시작 → 30초 자동 마감(관리자 화면이 열린 상태) → 정답 공개 → 다음 문제. 일시 정지, 수동 마감, 재실시, 중간 순위, 학급 입장 해제 가능.
- 송출 `#screen`: 전체 화면 및 음향 버튼을 한 번 클릭하여 브라우저의 자동 재생 제한을 해제합니다. 학생 선택 번호는 응답 마감 이후 공개됩니다.
- 학생 `#join`: QR로 접속, 학년·반 선택, 1/2/3번 선택. 30초 내 수정 가능, 마지막 제출로 채점. 같은 탭에서 재접속하면 유지됩니다. 다른 기기로 교체하려면 관리자에게 기존 학급 입장 해제를 요청하세요.
- 20번 종료 후 학년별 1~3위 발표. 점수 우선, 동점 시 정답 제출 누적 시간, 그마저 같으면 정답 수, 전부 같으면 공동 순위. 미응답 0점. CSV 결과는 Excel에서 열 수 있습니다.
- 새 게임 초기화는 기존 참가와 점수를 삭제합니다. 그 전에 결과 CSV를 저장하세요.

## 4. 운영 전 점검 / 제한

- 실제 Firebase 프로젝트/학교 Wi-Fi/23대 동시 접속 테스트는 배포 후 반드시 실시하세요.
- 학급별 고유 계정이 아닌 익명 인증과 학급 선점 방식입니다. 먼저 선택한 기기가 해당 반을 차지합니다. 학생이 다른 반을 고르는 것을 완전히 막으려면 학급별 PIN 또는 사전 배부 토큰이 필요합니다. 관리자가 입장 학급을 확인하고 잘못된 입장을 해제하세요.
- Firebase 요금제의 저장/다운로드/접속 한도는 콘솔에서 확인하세요. 사진은 압축되며 저장 세트는 12MB 이하로 제한됩니다.
- 편집기는 PPT와 유사한 기본 요소 편집기이며 PPT의 모든 기능을 제공하지 않습니다. 한 번에 서버에는 하나의 문제 세트를 저장하고, 여러 세트는 JSON 파일로 보관합니다.
- 서버 시간이 응답 마감 기준입니다. 자동 마감 및 진행은 관리자 탭이 켜져 있어야 합니다. 관리자 여러 탭에서 동시에 조작하지 마세요.
- 결과 내보내기는 XLSX가 아닌 UTF-8 BOM CSV입니다.
- 1학년 8개 반, 2학년 8개 반, 3학년 7개 반을 가정했습니다. 학급 구성 변경 시 app.js의 `classes` 및 학년별 선택 목록, Firebase 규칙을 함께 변경해야 합니다.
