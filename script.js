// ================= ADD STUDENT =================
const form = document.getElementById("studentForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const key = document.getElementById("key").value;

    const student = {
      id: document.getElementById("id").value,
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      course: document.getElementById("course").value
    };

    let data = JSON.parse(localStorage.getItem(key)) || [];
    data.push(student);

    localStorage.setItem(key, JSON.stringify(data));

    form.reset();
    alert("Student Added!");
  });
}


// ================= VIEW STUDENT =================
function loadData() {
  const key = document.getElementById("viewKey").value;
  const tableBody = document.getElementById("tableBody");

  tableBody.innerHTML = "";

  let data = JSON.parse(localStorage.getItem(key)) || [];

  if (data.length === 0) {
    tableBody.innerHTML = <tr><td colspan="6" class="text-center">No Data Found</td></tr>;
    return;
  }

  data.forEach((s, index) => {
    const row = `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td>${s.course}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent('${key}', ${index})">
            Delete
          </button>
        </td>
      </tr>
    `;

    tableBody.innerHTML += row;
  });
}


// ================= DELETE =================
function deleteStudent(key, index) {
  const confirmDelete = confirm("Are you sure you want to delete this student?");
  if (!confirmDelete) return;

  let data = JSON.parse(localStorage.getItem(key)) || [];

  data.splice(index, 1);

  localStorage.setItem(key, JSON.stringify(data));

  loadData();
}