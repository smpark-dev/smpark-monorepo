# 데스크탑(Windows) 배포 구성 - 보존용

Lightsail 서버로 옮기기 전까지 쓰던 배포 구성이다. 지금은 쓰지 않지만 참고용으로 남겨 둔다.
`.github/workflows` 밖에 있으므로 GitHub Actions가 실행하지 않는다.

## 당시 구조

```
develop / main에 push
  → self-hosted 러너(Windows 데스크탑)에서 실행
  → nx affected로 바뀐 앱만 골라 앱별로(matrix) 진행
  → lint → build:staging / build:prod (빌드 + docker-compose build + Docker Hub push)
  → .env 파일을 scp로 데스크탑 D:/ 에 전송
  → ssh로 deploy.bat 실행(데스크탑에 있던 스크립트, 저장소에는 없음)
  → nginx 포트:앱 포트로 컨테이너 실행
```

## 파일

| 파일                                      | 원래 위치                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| `workflows/staging.yml`, `production.yml` | `.github/workflows/`                                                          |
| `smpark-oauth2.0/docker-compose*.yml`     | `apps/smpark-oauth2.0/`                                                       |
| `smpark-resource/docker-compose*.yml`     | `apps/smpark-resource/`                                                       |
| `*/project-targets.json`                  | 각 앱 `project.json`의 `targets` 중 `build:staging`, `build:prod`, `docker:*` |

- compose 파일의 `build.context: ../../`는 원래 위치(`apps/<앱>/`) 기준이다. 이 폴더에서는 그대로 동작하지 않는다.
- 워크플로 파일에는 옮기기 직전에 추가했던 변경(제로 인스톨 제거 후 `yarn install` 단계, `environment:` 지정, SMTP 설정 줄)이 들어 있다. 그 이전 원본은 git 기록에서 볼 수 있다: `git log -- .github/workflows/staging.yml`
- smpark-space의 Dockerfile, compose 파일, 타깃은 Vercel로 옮기면서 `smpark-space/`에 보존했다.
