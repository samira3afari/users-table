const loadBtn = document.getElementById('load-btn');
const loadingDiv = document.getElementById('loading');
const usersTable = document.getElementById('users-table');
const tableBody = document.getElementById('table-body');
let allUsers = [];
async function loadUsers() {
    // ۱. UI رو آماده کن
    loadBtn.disabled = true;
    loadingDiv.style.display = 'block';
    usersTable.style.display = 'none';
    tableBody.innerHTML = ''; // جدول قبلی رو پاک کن

    try {
        // ۲. درخواست به سرور
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        allUsers = users; 
        users.forEach(user => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address.city}</td>
            <td>${user.company.name}</td>
            `;
            tableBody.appendChild(tr);
        });
        // ۴. نمایش جدول
        usersTable.style.display = 'table';
        
    } catch (error) {
        console.error(error);
        loadingDiv.textContent = "خطا در دریافت اطلاعات!";
    } finally {
        loadBtn.disabled = false;
        loadingDiv.style.display = 'none';
    }
}

// تابع فیلتر کردن
function filterUsers() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    // پاک کردن جدول فعلی
    tableBody.innerHTML = '';
    
    // فیلتر کردن لیست اصلی
    const filteredUsers = allUsers.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );
    
    // نمایش دوباره کاربران فیلتر شده
    filteredUsers.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.address.city}</td>
            <td>${user.company.name}</td>
        `;
        tableBody.appendChild(tr);
    });
}

// وصل کردن رویداد به input
document.getElementById('search-input').addEventListener('input', filterUsers);

loadBtn.addEventListener('click', loadUsers);