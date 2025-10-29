const BASE_URL = "https://jsonplaceholder.typicode.com";

export function getAllPosts() {
  return fetch(`${BASE_URL}/posts`).then(res => res.json());
}

export function getPostById(postId) {
  return fetch(`${BASE_URL}/posts/${postId}`).then(res => res.json());
}

export function deletePost(postId) {
  return fetch(`${BASE_URL}/posts/${postId}`, {
    method: "DELETE"
  });
}

export function getComments(postId) {
  return fetch(`${BASE_URL}/posts/${postId}/comments`).then(res => res.json());
}

export function createPost({ title, body, userId }) {
  return fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify({ title, body, userId })
  }).then(res => res.json());
}
