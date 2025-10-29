import { getAllPosts, getPostById, deletePost, getComments, createPost } from "./api.js";

const root = document.getElementById("root");

export function DesignNavbar() {
  const navbar = document.createElement("div");
  navbar.className = "navbar";
  navbar.innerHTML = `<h1>Aqdar Ahmad</h1> <button id="nav-btn">Create Post</button>`;
  navbar.querySelector("#nav-btn").addEventListener("click", Createnewpost);
  return navbar;
}

export function Homepage() {
  root.innerHTML = '';
  root.appendChild(DesignNavbar());

  const container = document.createElement("div");
  container.className = "post-container";
  root.appendChild(container);

  getAllPosts().then(posts => {
    posts.forEach(post => Createpost(post, container));
  });
}

export function Createpost({ id, title, body }, container) {
  const postcard = document.createElement("div");
  postcard.className = "post";
  postcard.innerHTML = `
    <h2>${title}</h2>
    <p>${body}</p>
    <button class="detail-btn">Details</button>
  `;
  postcard.querySelector(".detail-btn").addEventListener("click", () => {
    FetchPostDetails(id);
  });
  container.appendChild(postcard);
}

export function FetchPostDetails(postId) {
  root.innerHTML = '';
  root.appendChild(DesignNavbar());

  getPostById(postId).then(post => {
    const postDiv = document.createElement("div");
    postDiv.className = "post-detail";
    postDiv.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
      <button class="delete-btn">Delete Post</button>
      <h3>Comments:</h3>
      <ul id="comments-list"></ul>
    `;

    postDiv.querySelector(".delete-btn").addEventListener("click", () => {
      deletePost(postId).then(() => {
        alert("Post deleted!");
        Homepage();
      });
    });

    root.appendChild(postDiv);

    getComments(postId).then(comments => {
      const list = document.getElementById("comments-list");
      comments.forEach(comment => {
        const li = document.createElement("li");
        li.textContent = `${comment.name}: ${comment.body}`;
        list.appendChild(li);
      });
    });
  });
}

export function Createnewpost() {
  root.innerHTML = '';
  root.appendChild(DesignNavbar());

  const form = document.createElement("form");
  form.innerHTML = `
    <input type="text" id="title" placeholder="Title" required />
    <textarea id="body" placeholder="Body" required></textarea>
    <button type="submit">Create</button>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const body = document.getElementById("body").value;

    createPost({ title, body, userId: 1 }).then(() => {
      alert("Post created!");
      Homepage();
    });
  });

  root.appendChild(form);
}
