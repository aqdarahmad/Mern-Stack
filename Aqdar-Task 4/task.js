const root = document.getElementById("root");

function DesignNavbar() {
    const navbar = document.createElement("div");
    navbar.className = "navbar";
    navbar.innerHTML = `<h1>Aqdar Ahmad</h1> <button id="nav-btn">Create Post</button>`;
    navbar.querySelector("#nav-btn").addEventListener("click", Createnewpost);
    return navbar;
}

function Homepage() {
    document.getElementById("root").innerHTML = '';
    document.getElementById("root").appendChild(DesignNavbar());

    const container = document.createElement("div");
    container.className = "post-container";
    document.getElementById("root").appendChild(container);

    fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json())
        .then(posts => {
            posts.forEach(post => Createpost(post, container));
        });
}
//destructure
function Createpost({ id, title, body, userId }, container) {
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

function FetchPostDetails(postId) {
    document.getElementById("root").innerHTML = '';
    document.getElementById("root").appendChild(DesignNavbar());

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(res => res.json())
        .then(post => {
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
                fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
                    method: 'DELETE'
                }).then(() => {
                    alert("Post deleted!");
                    Homepage();
                });
            });

            document.getElementById("root").appendChild(postDiv);

            fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
                .then(res => res.json())
                .then(comments => {
                    const list = document.getElementById("comments-list");
                    comments.forEach(comment => {
                        const li = document.createElement("li");
                        li.textContent = `${comment.name}: ${comment.body}`;
                        list.appendChild(li);
                    });
                });
        });
}

function Createnewpost() {
    document.getElementById("root").innerHTML = '';
    document.getElementById("root").appendChild(DesignNavbar());

    const form = document.createElement("form");
    form.innerHTML = `
        <input type="text" id="title" placeholder="Title" required />
        <textarea id="body" placeholder="Body" required></textarea>
        <button type="submit">Create</button>
    `;

    form.addEventListener("submit", (e) => {
        //بمنع الديفولت بيهايفور 
        e.preventDefault();
        const title = document.getElementById("title").value;
        const body = document.getElementById("body").value;

        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({ title, body, userId: 1 })
        })
        .then(res => res.json())
        .then(data => {
            alert("Post created!");
            Homepage();
        });
    });

    document.getElementById("root").appendChild(form);
}

window.onload = () => {
    Homepage();
};
