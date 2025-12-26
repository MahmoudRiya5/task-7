const addForm = document.getElementById('add-post-form');
const userSelect = document.getElementById('user-select');

// fetching the users into dropdown
async function fetchUsers() {
  try {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    const users = data.users;

    userSelect.innerHTML = '<option value="">Select user</option>' +
      users.map(user => `<option value="${user.id}">${user.firstName} ${user.lastName}</option>`).join('');

  } catch (error) {
    console.log("An error occured", error);
  }
}

// sending the form
addForm.onsubmit = async (e) => {
  e.preventDefault(); // preventing the page from refresh

  // preparing the new data
  const postData = {
    title: document.getElementById('post-title').value,
    body: document.getElementById('post-body').value,
    userId: parseInt(document.getElementById('user-select').value)
  };

  try {
    //execution the POST process
    const res = await fetch('https://dummyjson.com/posts/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData)
    });

    const result = await res.json();

    // printing the added data
    console.log("Added successfully:", result);

    alert("Added successfully");
    window.location.href = "posts.html";

  } catch (error) {
    console.log("An error occured", error);
  }
};

//execute the fetchUsers()
fetchUsers();