function Post({ post }) {
  // Render post...

  const { title, content } = post;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}


// 此函数在构建时被调用
export async function getStaticPaths() {
  const res = await fetch('http://127.0.0.1:4523/m1/7194798-6920255-default/posts')
  const posts = await res.json()

  const paths = posts.map((post) => ({
    params: { id: String(post.id) },
  }))

  return { paths, fallback: false }
}


// 在构建时也会被调用
export async function getStaticProps({ params }) {
  // params 包含此片博文的 `id` 信息。
  // 如果路由是 /posts/1，那么 params.id 就是 1
  // const res = await fetch(`https://.../posts/${params.id}`)
  const res = await fetch(`http://127.0.0.1:4523/m1/7194798-6920255-default/posts/${params.id}`)
  const post = await res.json()
  console.log('🚀 --> getStaticProps --> post:', post);

  // 通过 props 参数向页面传递博文的数据
  return { props: { post } }
}

export default Post