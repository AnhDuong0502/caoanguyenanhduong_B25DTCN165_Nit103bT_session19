
let listPeson = JSON.parse(localStorage.getItem("listPeson")) || [];

let form = document.getElementById("contact-form");
form.addEventListener("submit", addPerson);

let editingId = null; 


function addPerson(e) {
    e.preventDefault(); 
    let name = document.getElementById('contact-name').value.trim();
    let phone = document.getElementById('contact-phone').value.trim();
    let email = document.getElementById('contact-email').value.trim();
    if (name === "" || name.length < 2) {
        alert("Tên phải có ít nhất 2 ký tự!");
        return;
    }
    let nameCheck = /^[a-zA-ZÀ-ỹ\s]+$/;
    if (!nameCheck.test(name)) {
        alert("Tên không được chứa số hoặc ký tự đặc biệt!");
        return;
    }

    let phoneCheck = /^(0|\+84)[0-9]{9}$/;
    if (!phoneCheck.test(phone)) {
        alert("Số điện thoại không hợp lệ! (0xxxxxxxxx hoặc +84xxxxxxxxx)");
        return;
    }

    let emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailCheck.test(email)) {
        alert("Email không hợp lệ!");
        return;
    }

    if (!editingId && listPeson.some(p => p.email === email)) {
        alert("Email đã tồn tại trong danh bạ!");
        return;
    }

    if (editingId) {

        let person = listPeson.find(p => p.id === editingId);
        person.name = name;
        person.phone = phone;
        person.email = email;
        editingId = null;
        form.querySelector(".btn-add").textContent = "Thêm";
    } else {
      
        let maxId = listPeson.length ? Math.max(...listPeson.map(p => p.id)) : 0;
        let newPerson = {
            id: maxId + 1,
            name,
            phone,
            email
        };
        listPeson.push(newPerson);
    }

    localStorage.setItem("listPeson", JSON.stringify(listPeson));
    form.reset();
    renderPerson();
}
function renderPerson() {
    let list = document.getElementById('contact-tbody');
    list.innerHTML = "";

    listPeson.forEach(p => {
        list.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.phone}</td>
            <td>${p.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" data-id="${p.id}">Sửa</button>
                    <button class="btn-delete" data-id="${p.id}">Xóa</button>
                </div>
            </td>
        </tr>`;
    });
    document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", () => {
            let id = parseInt(btn.dataset.id);
            deletePerson(id);
        });
    });
    document.querySelectorAll(".btn-edit").forEach(btn => {
        btn.addEventListener("click", () => {
            let id = parseInt(btn.dataset.id);
            editPerson(id);
        });
    });
}

function deletePerson(id){
    if(!confirm("Bạn có chắc chắn muốn xóa danh bạ này?")) return;
    listPeson = listPeson.filter(p => p.id !== id);
    localStorage.setItem("listPeson", JSON.stringify(listPeson));
    renderPerson();
}

function editPerson(id){
    let person = listPeson.find(p => p.id === id);
    if(!person) return;

    document.getElementById('contact-name').value = person.name;
    document.getElementById('contact-phone').value = person.phone;
    document.getElementById('contact-email').value = person.email;

    editingId = id;
    form.querySelector(".btn-add").textContent = "Cập nhật";
}

renderPerson();