// Firebase 콘솔 > 프로젝트 설정 > 내 앱 > SDK 설정 및 구성에서 복사
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT",
  appId: "YOUR_APP_ID"
};
// Authentication에서 만든 관리자 계정의 UID (database.rules.json에도 동일하게 입력)
export const ADMIN_UID = "YOUR_ADMIN_UID";
