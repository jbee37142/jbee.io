# CLAUDE.md

## 새 글 PR의 Vercel 미리보기 알리기

새 글(`content/**/*.md`)을 추가하거나 고친 PR을 올리면, 그 커밋의 Vercel 미리보기 배포가 끝나기를 기다렸다가 **글 페이지의 미리보기 주소를 항상 사용자에게 알린다.** PR에 커밋을 더 올릴 때마다 주소가 바뀌므로, 그때마다 새 주소를 알린다.

- 미리보기 주소는 GitHub에 기록되는 Vercel 배포 정보에서 얻는다. 배포가 아직 없거나 `pending`이면 성공·실패가 나올 때까지 기다린다.

  ```bash
  SHA=$(git rev-parse HEAD)
  ID=$(gh api "repos/jbee37142/jbee.io/deployments?sha=$SHA" --jq '.[0].id')
  gh api "repos/jbee37142/jbee.io/deployments/$ID/statuses" --jq '.[0] | "\(.state) \(.environment_url)"'
  ```

- 알릴 주소는 배포 주소 뒤에 글 경로를 붙인 것이다: `<environment_url>/articles/<category>/<permalink>`
- 배포가 실패하면 실패했다고 알리고, Vercel 상태의 링크를 함께 전한다.
- 미리보기에서는 og:image가 운영 주소(`https://jbee.io/...`)를 가리키므로, 머지 전에는 공유 미리보기 이미지가 나오지 않는다는 점도 필요하면 함께 알린다.
