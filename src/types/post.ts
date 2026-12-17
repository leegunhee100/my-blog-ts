// 타입(DTO)의 선언은 함수 밖에 한다.
// 아니면 별도의 파일로 뺀다.
export type Post = {
  id: number
  title: string
  createDate: string
  likes: number
}
