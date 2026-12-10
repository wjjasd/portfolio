# Assistant Kim — 1인 AI 에이전트 팀 + 지식 그래프 vault

## 한 줄 요약

Claude Code 위에 AI 비서 1명(민준)과 전문 에이전트 8명을 꾸려, 개인 제품을 기획부터 운영까지 돌리는 작업 체계. 모든 맥락은 Git으로 관리하는 Markdown vault(brain)에 둔다.

## 기본 정보

| 항목 | 내용 |
|------|------|
| 유형 | 개인 프로젝트 |
| 기여도 | 100% |
| 기간 | 2026.05 ~ 운영 중 (vault 초기 구축 2026-05-22) |
| 소속 | 개인 |

## 배경

회사 밖에서 혼자 여러 제품을 굴리려면 기획·디자인·개발·QA·기록을 모두 직접 해야 했다. 이 일을 역할별 AI 에이전트에 나눠 맡기고, 비서 에이전트가 요청을 작업으로 쪼개 위임·검증·통합 보고하는 체계를 만들었다. 맥락은 특정 도구 전용 형식이 아닌 Git 관리 Markdown vault 한곳에 모아, 도구가 바뀌어도 팀을 다시 꾸릴 수 있게 했다. 추가 구독 없이 Claude Code + GitHub Free + Obsidian만으로 운영한다.

## 나의 역할과 기여

- AI 비서(민준) + 전문 에이전트 8명 정의: system-architect, frontend-dev, backend-dev, designer, qa, researcher, writer, archivist
- 모델 배정(판단·검증 Opus / 실행 Sonnet)과 체크포인트 규칙: 설계 직후 멈춤, Step별 검증, 같은 에러 2회면 중단·보고, 새 기능은 코드 리뷰 통과 후 배포, 비용 발생은 사용자 승인
- brain vault 설계: 프로젝트별 overview·decisions·tasks·log, 플레이북, 프로젝트 공통 교훈(lessons). 2026-12 위키링크 정리 + 주간 그래프 점검 규칙 도입 → 연결 덩어리 26 → 4, 고립 문서 21 → 3, 지식 문서 연결 8 → 26
- 찰떡 테스트(chalteok.com) 운영: 28일 방문자 15명(GA4)을 보고 "많이 내고 데이터로 거르기"로 전환. 데이터 파일 하나로 테스트를 만드는 범용 엔진, 주제 하나로 기획·구현·테스트·배포까지 끝내는 `/new-test` 스킬. 현재 테스트 7개
- 방문자 101명 중 73명이 참여 시간 0초 해외 봇(실제 국내 28명)임을 확인 → 병목을 "노출"로 재정의. 인스타 캐러셀 카드(1080×1350)·캡션 자동 생성기(헤드리스 Chrome, 내용 넘침 검사), 승인 후 게시
- 유튜브 영상 생성기: Qwen3-TTS 목소리 클론(후보 6개 중 코드·가중치 상업 이용 + 한국어 공식 지원 유일) + FFmpeg 합성. 이 사이트의 4분 소개 영상 제작

## 기술 스택

| 영역 | 기술 |
|------|------|
| 오케스트레이션 | Claude Code (서브에이전트·스킬), Opus / Sonnet |
| 지식 | Markdown + Git (GitHub Private), Obsidian |
| 결과물 | Next.js·TypeScript (찰떡 테스트), Python·FFmpeg·Qwen3-TTS (영상 생성기) |
| 원칙 | 추가 SaaS 0, 도구 독립 형식(plain Markdown) |

## 정량적 성과

- 에이전트 1+8, vault 문서 141개, 진행 프로젝트 6 / 아카이브 5 (2026-12-11 기준)
- vault 그래프: 연결 덩어리 26 → 4, 고립 문서 21 → 3, 지식 문서 연결 8 → 26, 고아 첨부 31 → 0
- 찰떡 테스트 7개 운영, 인스타 카드 세트 5개 생성

## 미디어

- 반복 영상: `graph_timelapse.mp4` (Obsidian 그래프 타임랩스 3배속, 소리 없음)
- 이미지: `agent_team.jpg`(에이전트 팀 구조도), `graph_view.png`(그래프 뷰), `chalteok_insta_card.png`(자동 생성 인스타 카드)

## 링크

- 찰떡 테스트: https://chalteok.com
- 4분 소개 영상: https://youtu.be/4wsmv-hLIi0
- GitHub: 비공개 (개인 vault)
