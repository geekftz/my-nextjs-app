// TODO: 需要获取 `posts`（通过调用 API ）
//       在此页面被预渲染之前
function Blog({ posts }) {
  return (
    <ul id="posts">
      {posts.map((post) => (
        // eslint-disable-next-line react/jsx-key
        // <li>{post.title}</li>
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}

// 此函数在构建时被调用
export async function getStaticProps() {
  // 调用外部 API 获取博文列表
  const res = await fetch('http://127.0.0.1:4523/m1/7194798-6920255-default/posts')
  const posts = await res.json()
  console.log('🚀 --> getStaticProps --> posts:', posts);


  // 通过返回 { props: { posts } } 对象，Blog 组件
  // 在构建时将接收到 `posts` 参数
  return {
    props: {
      posts,
    },
  }
}

export default Blog