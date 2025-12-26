let postsContainer = document.getElementById('posts-container');

async function getPosts() {
  try {
    // fetching posts
    const response = await fetch('https://dummyjson.com/posts');
    const data = await response.json();
    const allPosts = data.posts;

    // fetching post authors
    const authorResponse = await fetch('https://dummyjson.com/users?limit=208');
    const authorData = await authorResponse.json();
    const allAuthors = authorData.users;

    //intilaize the page
    postsContainer.innerHTML = "";

    // display each post
    allPosts.map(currentPost => {
      //find the author
      const author = allAuthors.find(someAuthor => someAuthor.id === currentPost.userId);
      const authorName = author;

      //create the post card
      const postCard = document.createElement('div');
      postCard.className = "col-md-4 mb-3";

      postCard.innerHTML = `
    <div class="card h-100">
        <div class="card-body">
            <h5 class="card-title">${currentPost.title}</h5>
            <p class="card-text">${currentPost.body.substring(0, 96)}...</p>
            <p><strong>By author</strong> ${authorName}</p>
            <p class="text-secondary">Likes: ${currentPost.reactions.likes || currentPost.reactions}</p>
            <a href="post.html?id=${currentPost.id}" class="btn btn-outline-success btn-sm">More details</a>
        </div>
    </div>
  `;

      // add to the container
      postsContainer.appendChild(postCard);
    });

  } catch (error) {
    console.log("An error occured", error);
  }
}

//execute the getPosts()
getPosts();