import React, { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

 async function updatePost(id) {

  await fetch(`http://localhost:3000/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title: "Updated", body: "New content" }),
  });


  const res = await fetch("http://localhost:3000/posts");
  const data = await res.json();
  setPosts(data); 
}


  return (
    <div>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <button onClick={() => updatePost(post.id)}>Update</button>
        </div>
      ))}
    </div>
  );
}
export default Posts;
