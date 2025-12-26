const postId = new URLSearchParams(window.location.search).get('id');

async function getPostDetails() {
    const [postRes, usersRes, commentsRes] = await Promise.all([
        fetch(`https://dummyjson.com/posts/${postId}`),
        fetch('https://dummyjson.com/users?limit=208'),
        fetch(`https://dummyjson.com/posts/${postId}/comments`)
    ]);

    const post = await postRes.json();
    const users = await usersRes.json();
    const comments = await commentsRes.json();
    const author = users.users.find(u => u.id === post.userId);

    document.getElementById('post-content').innerHTML = `
        <div class="card">
            <h1>${post.title}</h1>
            <p>${post.body}</p>
            <p><strong>بواسطة:</strong> ${author.firstName} ${author.lastName}</p>
            <div>${post.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}</div>
            <hr>
            <h4>التعليقات (${comments.total}):</h4>
            ${comments.comments.map(c => `<p><strong>${c.user.username}:</strong> ${c.body}</p>`).join('')}
            <div style="margin-top: 20px;">
                <a href="edit-post.html?id=${post.id}" class="btn btn-success">تعديل</a>
                <button onclick="deletePost()" class="btn btn-danger">حذف</button>
            </div>
        </div>`;
}

async function deletePost() {
    if(confirm("هل أنت متأكد من الحذف؟")) {
        const res = await fetch(`https://dummyjson.com/posts/${postId}`, { method: 'DELETE' });
        console.log("Delete Response:", await res.json());
        window.location.href = 'posts.html';
    }
}
getPostDetails();