let employees = JSON.parse(localStorage.getItem("employees")) || [];

let formTitle = document.getElementById("formTitle");

const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");

renderTable();

function validateForm() {

    const name = inputName.value.trim();
    const dob = inputDob.value;
    const email = inputEmail.value.trim();

    if (name === "") {
        alert("Họ và tên không được để trống");
        return false;
    }

    if (!dob) {
        alert("Ngày sinh không được để trống");
        return false;
    }

    if (email === "") {
        alert("Email không được để trống");
        return false;
    }

    const emailRegex = /[^\s@]+@[^\s@]+\.[^\s@]/;
        
    if (!emailRegex.test(email)) {
        alert("Email không đúng định dạng");
        return false;
    }

    const isDuplicate = employees.some(
        emp => emp.email.toLowerCase() === email.toLowerCase()
    );

    if (isDuplicate) {
        alert("Email đã tồn tại");
        return false;
    }

    return true;
}

function formatDate(dateStr) {
    const d = new Date(dateStr);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    return `${day}/${month}/${year}`;
}

btnSubmit.addEventListener("click", function (e) {
    e.preventDefault();

    if (!validateForm()) return;

    const newId = employees.length + 1;

    const newEmployee = {
        id: newId,
        name: inputName.value.trim(),
        dob: formatDate(inputDob.value),
        email: inputEmail.value.trim(),
        address: inputAddress.value.trim()
    };

    employees.push(newEmployee);

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    renderTable();

    alert("Thêm nhân viên thành công!");

    resetForm();
});

function resetForm() {
    inputName.value = "";
    inputDob.value = "";
    inputEmail.value = "";
    inputAddress.value = "";
}

function renderTable() {

    tableBody.innerHTML = "";

    if (employees.length === 0) {
        tableBody.innerHTML =
            `<tr>
        <td colspan="6" style="text-align:center">
          Chưa có nhân viên
        </td>
      </tr>`;
        totalBadge.textContent = "0 nhân viên";
        return;
    }

    employees.forEach((emp, index) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
      <td>${index + 1}</td>
      <td class="td-name">${emp.name}</td>
      <td>${emp.dob}</td>
      <td class="td-email">${emp.email}</td>
      <td>${emp.address || ""}</td>
      <td>
        <div class="td-actions">
          <button class="btn btn-sm btn-edit">✏ Sửa</button>
          <button class="btn btn-sm btn-delete">✕ Xóa</button>
        </div>
      </td>
    `;

        tableBody.appendChild(tr);
    });

    totalBadge.textContent =
        employees.length + " nhân viên";
}