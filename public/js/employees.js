$(document).ready(function () {
  //initialize the DataTable
  const table = new DataTable("#employeeTable", {
    searching: false,
    ajax: {
      url: "/employees/searchEmployees",
      dataSrc: "",
    },
    columns: [
      { data: "name" },
      { data: "email" },
      { data: "employee_code" },
      { data: "designation" },
      {
        data: "status",
        render: function (data) {
          if (data === "active") {
            return '<span class="badge rounded-pill text-bg-success">Active</span>';
          } else {
            return '<span class="badge rounded-pill text-bg-danger">Inactive</span>';
          }
        },
      },
      {
        data: "id",
        render: function (data) {
          return `<button class="btn btn-sm btn-outline-secondary me-1 edit-employee-btn" type="button" title="Edit Employee" data-id="${data}">
                  <i class="bi bi-pencil-fill"></i>
                </button>`;
        },
      },
    ],
    layout: {
      topStart: null,
      topEnd: null,
      bottomStart: "pageLength",
      bottomEnd: "paging",
    },
  });

  // handle search employees
  $("#searchBtn").on("click", function () {
    const value = $("#searchInput").val();
    table.ajax
      .url(`/employees/searchEmployees?search=${encodeURIComponent(value)}`)
      .load();
  });

  // handle add or update employee form submission
  $("#employeeDetails").on("submit", function (e) {
    e.preventDefault();

    let formData = {
      name: $("#name").val(),
      email: $("#email").val(),
      employeeId: $("#employeeId").val(),
      designation: $("#designation").val(),
    };

    if ($("#employeeDetails").data("editing-id")) {
      formData.id = $("#employeeDetails").data("editing-id");
    }

    $.ajax({
      url: "/employees/saveEmployee",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(formData),
      success: function (response) {
        clearValidationErrors();
        $("#exampleModal").modal("hide");
        $("#employeeDetails")[0].reset();
        location.reload();
      },
      error: function (xhr) {
        clearValidationErrors();
        if (xhr.responseJSON && xhr.responseJSON.errors) {
          showValidationErrors(xhr.responseJSON.errors);
        } else {
          console.error("Error:", xhr.responseJSON);
        }
      },
    });
  });

  $(document).on("click", ".edit-employee-btn", function () {
    const id = $(this).data("id");

    $.ajax({
      url: `/employees/getEmployeeDetails/${id}`,
      method: "GET",
      success: function (employee) {
        console.log(employee, "employee");
        $("#name").val(employee.name);
        $("#email").val(employee.email);
        $("#employeeId").val(employee.employee_code);
        $("#designation").val(employee.designation);
        $("#employeeDetails").data("editing-id", id);
        $("#detailsModalLabel").text("Update Employee Details");
        $("#detailsModal").modal("show");
      },
    });
  });

  $("#detailsModal").on("hidden.bs.modal", function () {
    $("#employeeDetails")[0].reset();
    clearValidationErrors(); 
    $("#employeeDetails").removeData("editing-id"); 
    $("#detailsModalLabel").text("Add New Employee");
  });
});

function showValidationErrors(errors) {
  clearValidationErrors();

  errors.forEach(function (err) {
    const field = $(`#${err.field}, [name="${err.field}"]`);
    field.addClass("is-invalid");
    field.siblings(".invalid-feedback").text(err.message);
  });
}

function clearValidationErrors() {
  $(".is-invalid").removeClass("is-invalid");
  $(".invalid-feedback").text("");
}
