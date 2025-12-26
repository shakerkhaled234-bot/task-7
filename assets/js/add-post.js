
async function loadUsers() {
    try {
        const response = await fetch('https://dummyjson.com/users?limit=208');
        const data = await response.json();
        const select = document.getElementById('user-select');
        

        select.innerHTML = '<option value="">-- اختر مستخدماً --</option>';

        data.users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = `${user.firstName} ${user.lastName}`;
            select.appendChild(option);
        });
    } catch (error) {
        console.error("خطأ في جلب المستخدمين:", error);
    }
}
document.getElementById('add-post-form').onsubmit = async (e) => {
    e.preventDefault();

    const postData = {
        title: document.getElementById('title').value,
        body: document.getElementById('body').value,
        userId: parseInt(document.getElementById('user-select').value)
    };

    try {
        const response = await fetch('https://dummyjson.com/posts/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postData)
        });

        const result = await response.json();


        console.log("Add Post Response (Success):", result);

        alert("تم إضافة المنشور بنجاح! راجع الـ Console لمشاهدة النتيجة.");

        window.location.href = 'posts.html';

    } catch (error) {
        console.error("حدث خطأ أثناء الإضافة:", error);
    }
};


loadUsers();