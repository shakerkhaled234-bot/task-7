
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id');


if (!postId) {
    window.location.href = 'posts.html';
}


document.getElementById('cancel-btn').href = `post.html?id=${postId}`;

async function setupEditPage() {
    try {

        const [postRes, usersRes] = await Promise.all([
            fetch(`https://dummyjson.com/posts/${postId}`),
            fetch('https://dummyjson.com/users?limit=208')
        ]);

        const post = await postRes.json();
        const usersData = await usersRes.json();


        document.getElementById('edit-title').value = post.title;
        document.getElementById('edit-body').value = post.body;


        const select = document.getElementById('edit-user-select');
        usersData.users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = `${user.firstName} ${user.lastName}`;
            

            if (user.id === post.userId) {
                option.selected = true;
            }
            select.appendChild(option);
        });

    } catch (error) {
        console.error("حدث خطأ أثناء تحميل البيانات:", error);
    }
}


document.getElementById('edit-form').onsubmit = async (e) => {
    e.preventDefault();

    const updatedData = {
        title: document.getElementById('edit-title').value,
        body: document.getElementById('edit-body').value,
        userId: document.getElementById('edit-user-select').value
    };

    try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: 'PUT', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        });

        const result = await response.json();


        console.log("Edit Response (PUT Success):", result);

        alert("تم تحديث المنشور بنجاح! (راجع الـ Console للتفاصيل)");

        window.location.href = `post.html?id=${postId}`;

    } catch (error) {
        console.error("خطأ في عملية التحديث:", error);
    }
};


setupEditPage();