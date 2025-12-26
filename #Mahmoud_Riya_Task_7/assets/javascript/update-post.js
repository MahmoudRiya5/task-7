const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');

const updateForm = document.getElementById('update-post-form');
const titleInput = document.getElementById('update-title');
const bodyInput = document.getElementById('update-body');
const userSelect = document.getElementById('update-user-select');

//fetching the data
async function initUpdatePage() {
  try {
    // fetching the current post details
    const postRes = await fetch(`https://dummyjson.com/posts/${postId}`);
    const post = await postRes.json();

    // fetching users list
    const usersRes = await fetch('https://dummyjson.com/users');
    const usersData = await usersRes.json();
    const users = usersData.users;

    userSelect.innerHTML = users.map(u => `
            <option value="${u.id}" ${u.id === post.userId ? 'selected' : ''}>
                ${u.firstName} ${u.lastName}
            </option>
        `).join('');

    // updating the form fields
    titleInput.value = post.title;
    bodyInput.value = post.body;

  } catch (error) {
    console.log("An error occured", error);
  }
}

//sending the updates
updateForm.onsubmit = async (e) => {
  e.preventDefault();

  const updatedData = {
    title: titleInput.value,
    body: bodyInput.value,
    userId: parseInt(userSelect.value)
  };

  try {

    const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });

    const result = await res.json();

    // printing the updated data
    console.log("Updated successfully:", result);

    alert("Updated successfully");

    window.location.href = `post.html?id=${postId}`;

  } catch (error) {
    console.log("An error occured", error);
  }
};

//execute the initUpdatePage()
initUpdatePage();