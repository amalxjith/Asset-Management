$(document).ready(function () {
  const table = new DataTable("#assetTable", {
    searching: false,
    ajax: {
      url: "/assets/searchAssets",
      dataSrc: "",
    },
    columns: [
      { data: "asset_name" },
      { data: "serial_number" },
      { data: "category_name" },
      {
        data: "issued_employee_name",
        render: function (data) {
          return data ? data : "N/A";
        },
      },
      { data: "model" },
      { data: "branch" },
      {
        data: "asset_price",
        render: function (data) {
          return `₹${parseFloat(data).toLocaleString("en-IN")}`;
        },
      },
      {
        data: "id",
        orderable: false,
        render: function (data) {
          return `
          <div class="btn-group">
            <button class="btn btn-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
              <i class="bi bi-pencil"></i>
            </button>
            <ul class="dropdown-menu">
              <li>
                <div class="dropdown-item issue-asset-btn" data-id="${data}">
                  <button class="btn btn-sm btn-outline-success" type="button" title="Issue">
                    <i class="bi bi-box-arrow-right"></i>
                  </button>
                  <span>Issue</span>
                </div>
              </li>
              <li>
                <div class="dropdown-item return-asset-btn" data-id="${data}">
                  <button class="btn btn-sm btn-outline-warning" type="button" title="Return">
                    <i class="bi bi-box-arrow-in-left"></i>
                  </button>
                  <span>Return</span>
                </div>
              </li>
              <li>
                <div class="dropdown-item scrap-asset-btn" data-id="${data}">
                  <button class="btn btn-sm btn-outline-danger" type="button" title="Scrap">
                    <i class="bi bi-x-circle"></i>
                  </button>
                  <span>Scrap</span>
                </div>
              </li>
              <li>
                <div class="dropdown-item update-asset-btn" data-id="${data}">
                  <button class="btn btn-sm btn-outline-primary" type="button" title="Update">
                    <i class="bi bi-gear"></i>
                  </button>
                  <span>Update</span>
                </div>
              </li>
            </ul>
          </div>
        `;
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

  $("#searchBtn").on("click", function () {
    const value = $("#searchInput").val();
    $("#assetTypeFilter").val("")
    table.ajax
      .url(`/assets/searchAssets?search=${encodeURIComponent(value)}`)
      .load();
  });

  $("#assetTypeFilter").on("change", function () {
    const value = $(this).val();
    $("#searchInput").val("");
    table.ajax
      .url(`/assets/searchAssets?type=${encodeURIComponent(value)}`)
      .load();
  });

  $("#assetDetails").on("submit", function (e) {
    e.preventDefault();

    let formData = {
      asset_name: $("#asset_name").val(),
      serial_number: $("#serial_number").val(),
      asset_category: $("#asset_category").val(),
      model: $("#model").val(),
      branch: $("#branch").val(),
      asset_price: $("#asset_price").val(),
    };

    if ($("#assetDetails").data("editing-id")) {
      formData.id = $("#assetDetails").data("editing-id");
    }

    $.ajax({
      url: "/assets/saveAsset",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(formData),
      success: function (response) {
        clearValidationErrors();
        $("#assetModal").modal("hide");
        $("#assetDetails")[0].reset();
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

  $("#categoryDetails").on("submit", function (e) {
    e.preventDefault();

    let formData = {
      category_name: $("#categoryName").val(),
    };

    if ($("#categoryDetails").data("editing-id")) {
      formData.id = $("#categoryDetails").data("editing-id");
    }

    $.ajax({
      url: "/assets/saveCategory",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(formData),
      success: function (response) {
        clearValidationErrors();
        $("#categoryModal").modal("hide");
        $("#categoryDetails")[0].reset();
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

  $(document).on("click", ".update-asset-btn", function () {
    const id = $(this).data("id");
    console.log(id, "ff");
    $.ajax({
      url: `/assets/getAssetDetails/${id}`,
      method: "GET",
      success: function (asset) {
        $("#asset_name").val(asset.asset_name);
        $("#serial_number").val(asset.serial_number);
        $("#asset_category").val(asset.asset_category);
        $("#model").val(asset.model);
        $("#branch").val(asset.branch);
        $("#asset_price").val(asset.asset_price);
        $("#assetDetails").data("editing-id", id);
        $("#assetModalLabel").text("Update Asset Details");
        $("#assetModal").modal("show");
      },
    });
  });

  $("#assetModal").on("hidden.bs.modal", function () {
    $("#assetDetails")[0].reset();
    clearValidationErrors();
    $("#assetDetails").removeData("editing-id");
    $("#assetModalLabel").text("Add New Employee");
  });
});
