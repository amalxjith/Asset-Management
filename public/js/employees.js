$(document).ready(function () {
  const table = new DataTable("#example", {
    searching: false,
    ajax: {
      url: "/employees/getEmployeesData",
      dataSrc: "data",
    },
    columns: [
      { data: "name" },
      { data: "email" },
      { data: "department" },
      { data: "designation" },
    ],
    layout: {
      topStart: null,
      topEnd: null,
      bottomStart: "pageLength",
      bottomEnd: "paging",
    },
  });

  $("#searchBtn").on("click", function () {
    const value = $("#searchInput").val();
    table.ajax
      .url(`/employees/getEmployeesData?search=${encodeURIComponent(value)}`)
      .load();
  });

  $('#addEmployee').on('submit', function (e) {
    e.preventDefault();

    const formData = {
      name: $('#name').val(),
      email: $('#email').val(),
      employeeId: $('#employeeId').val(),
      designation: $('#designation').val()
    };

    $.ajax({
      url: '/employees/addEmployee',
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(formData),
      success: function (response) {
        $('#exampleModal').modal('hide');
        $('#addEmployee')[0].reset();
      },
      error: function (xhr) {
        console.error('Error:', xhr.responseJSON);
      }
    });
  });
});
