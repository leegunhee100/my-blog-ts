import type { Post } from "@/types/post"

// 전달 받은 props도 type으로 정의해서 받는다.
// 만드는 방법은 컴포턴트이름Props
type ModalProps = {
  post: Post
}

function Modal({ post }: ModalProps) {
  // 자바스크립트 영역
  return (
    <div className="m-5 bg-gray-100 p-5">
      <h4 className="text-lg font-bold">{post.title}</h4>
      <p>{post.createDate}</p>
      <p>상세내용</p>
    </div>
  )
}

export default Modal