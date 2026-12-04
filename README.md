# 대만 블로그 (GitHub Pages)

`https://daeman-gobe.github.io` — GitHub Pages + Jekyll(기본 빌드)로 운영하는 블로그입니다.

## 구조

```
_config.yml            사이트 설정 (제목, 언어, 시간대, URL)
_layouts/              default / home / post / page 레이아웃
assets/css/style.css   스타일 (라이트·다크 자동)
index.html             글 목록 페이지
about.md               소개 페이지 (/about/)
privacy.md             개인정보처리방침 (/privacy/)
404.html               없는 주소 안내
_posts/                글 (마크다운)
```

## 새 글 올리는 방법

1. `_posts/` 폴더에 `YYYY-MM-DD-영문슬러그.md` 이름으로 파일을 만듭니다.
   예: `_posts/2026-12-10-telecom-plan-check.md`
2. 파일 맨 위에 아래 형식의 머리말(front matter)을 넣습니다.

```yaml
---
title: 글 제목
date: 2026-12-10 09:00:00 +0900
categories: [생활]
tags: [통신, 요금제]
description: 목록과 검색 결과에 보일 한 줄 요약
---
```

3. 본문을 마크다운으로 씁니다. (`##` 소제목, 목록, 표, 인용 모두 사용 가능)
4. `main` 브랜치에 커밋하고 push하면 1~3분 안에 사이트에 반영됩니다.

```bash
git add _posts/2026-12-10-telecom-plan-check.md
git commit -m "글: 통신 요금제 점검"
git push
```

GitHub API로 올릴 때는 `PUT /repos/daeman-gobe/daeman-gobe.github.io/contents/_posts/<파일명>` 를
사용하면 됩니다(내용은 base64). 저장소 푸시 권한이 연결된 환경에서 작업합니다.

## 글 쓸 때 지킬 것

- 실명·전화번호·집 주소 등 개인정보를 넣지 않습니다. 작성자는 `대만`으로만 표기합니다.
- 인물 사진은 쓰지 않습니다. 풍경·음식·건물·제품 사진만 사용합니다.
- 요금·일정·조건은 공식 안내를 확인하고 **확인 날짜**를 본문에 적습니다.
- 제휴 링크가 있으면 본문에 그 사실을 밝힙니다.
- 이미지는 `assets/images/<글슬러그>/` 폴더에 넣고 `/assets/images/...` 경로로 연결합니다.

## 나중에 붙일 것

- **Google AdSense**: `_layouts/default.html` 의 `<head>` 안에 주석으로 자리를 만들어 두었습니다.
  승인받은 `ca-pub-...` 값을 넣고 주석을 풀면 됩니다.
- **방문자 분석**: Google Analytics나 Plausible 스크립트도 같은 위치에 넣습니다.
- **댓글**: utterances(GitHub Issues 기반)나 giscus를 붙이면 서버 없이 댓글을 쓸 수 있습니다.
- **커스텀 도메인**: 저장소 Settings → Pages → Custom domain 에서 설정합니다.
