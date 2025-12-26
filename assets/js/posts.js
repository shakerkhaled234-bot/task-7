async function fetchAndDisplay() {
    try {
        const [postsRes, usersRes] = await Promise.all([
            fetch('https://dummyjson.com/posts'),
            fetch('https://dummyjson.com/users?limit=208')
        ]);
        const { posts } = await postsRes.json();
        const { users } = await usersRes.json();

        const list = document.getElementById('posts-list');
        list.innerHTML = '';

        posts.forEach(post => {
            const author = users.find(u => u.id === post.userId);
            list.innerHTML += `
                <div class="card">
                    <h3>${post.title}</h3>
                    <p>${post.body.substring(0, 100)}...</p>
                    <p><small>الكاتب: ${author ? author.firstName + ' ' + author.lastName : 'غير معروف'}</small></p>
                    <p> ${post.reactions.likes || post.reactions}</p>
                    <a href="post.html?id=${post.id}" class="btn btn-primary">عرض التفاصيل</a>
                </div>`;
        });
    } catch (error) { console.error("Error:", error); }
}
fetchAndDisplay();