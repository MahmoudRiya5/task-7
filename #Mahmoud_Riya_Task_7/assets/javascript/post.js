const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');

const postContent = document.getElementById('post-content');
const commentsContainer = document.getElementById('comments-container');
const editBtn = document.getElementById('edit-btn');
const deleteBtn = document.getElementById('delete-btn');

async function loadPostDetails() {
  try {
    // fetching post details
    const postRes = await fetch(`https://dummyjson.com/posts/${postId}`);
    const post = await postRes.json();

    // post author
    const usersRes = await fetch('https://dummyjson.com/users');
    const usersData = await usersRes.json();
    const author = usersData.users.find(u => u.id === post.userId);
    const authorName = author;

    // fetching comments
    const commentsRes = await fetch(`https://dummyjson.com/posts/${postId}/comments`);
    const commentsData = await commentsRes.json();
    const comments = commentsData.comments;

    // post details by tags
    const tagsHtml = post.tags.map(tag => `<span class="badge bg-secondary me-1">${tag}</span>`).join('');

    postContent.innerHTML = `
            <h1 class="display-5">${post.title}</h1>
            <p class="lead">${post.body}</p>
            <div class="mb-3">
                <strong>The author:</strong> ${authorName} | 
                <strong>Likes:</strong> ${post.reactions.likes || post.reactions}
            </div>
            <div class="mb-3">
                ${tagsHtml}
            </div>
        `;

    // display details
    if (comments.length > 0) {
      commentsContainer.innerHTML = comments.map(c => `
                <div class="list-group-item">
                    <strong>${c.user.username}:</strong>
                    <p class="mb-0">${c.body}</p>
                </div>
            `).join('');
    } else {
      commentsContainer.innerHTML = "<p>No comments</p>";
    }

    //edit button
    editBtn.onclick = () => {
      window.location.href = `update-post.html?id=${postId}`;
    };

  } catch (error) {
    console.log("An error occured", error);
  }
}

// delete button
deleteBtn.onclick = async () => {
  if (confirm("Do you want to delete?")) {
    try {
      const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
        method: 'DELETE'
      });
      const data = await res.json();

      // printing the deleted data
      console.log("Deleted successfully:", data);

      alert("Deleted successfully");
      window.location.href = "posts.html";
    } catch (error) {
      console.log("An error occured", error);
    }
  }
};

//execute the loadPostDetails()
loadPostDetails();