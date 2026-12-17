import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import type { Post } from "@/types/post"
import Modal from "@/pages/Modal"

function App() {
  // map 테스트
  //const mapTest = [1, 2, 3].map((item, index) => {
  //  console.log(item, index)
  //  return item * 2
  //})
  //console.log(mapTest)


  // 자바스크립트 영역
  // const post: string = '수원 우동 맛집'
  // 배열이나 오브젝트는 항상 복사 한 후 수정해서 set 함수에게 넘긴다.
  const [posts, setPosts] = useState<Post[]>([
    { id: 1, title: '남자 코트 추천', createDate: '2026-04-01', likes: 0 },
    { id: 2, title: '수원 우동 맛집', createDate: '2026-04-05', likes: 0 },
    { id: 3, title: '리액트 독학', createDate: '2026-04-10', likes: 0 },
  ])

  // 상세페이지를 보였다 안보였다 하는 상태값을 생성
  const [modal, setModal] = useState<boolean>(false)

  // 현재 눌린 게시글의 id를 저장하는 스테이트
  const [currentId, setCurrentId] = useState<number | null>(null)

  // 현재 선택된 포스트를 리턴하는 함수
  const currentPost = posts.find(x => x.id === currentId)

  function changeTitle() {
    // 0번째 title을 '여자 코트 추천'
    //1. 복사
    const newPosts = [...posts]
    //2. 수정
    newPosts[0] = { ...newPosts[0], title: '여자 코트 추천' }
    //3. set으로 저장
    setPosts(newPosts)
  }

  // 글 제목으로 정렬하기
  function handleSort() {
    const sorted = [...posts].sort((a, b) =>
      a.title.localeCompare(b.title))
    setPosts(sorted)
  }

  // 좋아요 1번째 게시글만 적용
  function addLikes(id: number) {
    // map으로 회전시키면서 수정할 id랑 같으면 좋아요 + 1
    // 1. 원본 복사
    const newPosts = posts.map(p => {
      if (p.id === id) {
        // 좋아요 + 1
        return { ...p, likes: p.likes + 1 }
      }
      return p
    })
    setPosts(newPosts)
  }
  // 제목 클릭 시 모달 보여주는 기능
  function handleTitleClick(id: number) {
    // 현재 모달이 닫혀 있는지 확인
    // 처음 modal = false
    if (!modal) {
      setCurrentId(id)
      setModal(true)
    } else if (currentId === id) {
      // 모달이 열려있고 같은 제목 눌렀을 때
      setModal(false)
    } else {
      // 모달 열려있고 다른 글을 눌렀을 경우
      setCurrentId(id)
    }
  }


  return (
    <div className="min-h-screen">
      <header className="flex h-14 items-center justify-center bg-black text-white">
        React + Vite + TS로 만드는 블로그
      </header>

      <div className="flex gap-2 p-4">
        <Button onClick={changeTitle}>제목 변경</Button>
        <Button onClick={handleSort}>글정렬하기</Button>
      </div>


      {/* 숫자는 1 이 기본적으로 4px 기본 16px*/}
      {posts.map((post) => (
        <div key={post.id} className="border-b px-5 py-3">
          <h4 className="text-lg font-bold cursor-pointer"
            onClick={() => { handleTitleClick(post.id) }}  >
            {post.title}
            <Button variant="ghost" size="icon"
              onClick={(e) => {
                // e 는 어떤게 눌렸는지 윈도우가 확인하는 용도
                // 부모한테 클릭 이벤트가 넘어가지 않도록 막아주는 역할
                e.stopPropagation()
                addLikes(post.id)
              }}>
              <Heart className="h-4 w-4" />
            </Button>
            {post.likes}
          </h4>
          <p className="text-sm text-gray-500">{post.createDate}</p>
        </div>
      ))}

      {/* html 내부에 기능을 넣으려면 {} 사용 */}
      {/* 사용 가능한거 : 변수, 함수, 3항연산자 */}
      {/* 자식에게 데이터 넘기는 방법 : 컴포넌트 이름 옆에 키:값 */}
      {modal && currentPost ? <Modal post={currentPost} /> : null}
    </div>
  )
}
export default App
