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
        data: "current_status",
        render: function (data, type, row) {
          if (data === "issued") {
            return `<span class="badge rounded-pill text-bg-primary text-capitalize">Issued to: ${row.issued_employee_name}</span>`;
          } else if (data === "scrapped") {
            return `<span class="badge rounded-pill text-bg-danger">Scrapped</span>`;
          } else {
            return `<span class="badge rounded-pill text-bg-success">Available</span>`;
          }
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
        render: function (data, type, row) {
          const isIssued = row.current_status === "issued";
          const isScrapped = row.current_status === "scrapped";

          let issueButton = "";
          if (!isIssued && !isScrapped) {
            issueButton = `
        <li>
          <div class="dropdown-item issue-asset-btn" data-id="${data}">
            <button class="btn btn-sm btn-outline-success" type="button" title="Issue">
              <i class="bi bi-box-arrow-right"></i>
            </button>
            <span>Issue</span>
          </div>
        </li>`;
          }

          let returnButton = "";
          if (isIssued) {
            returnButton = `
        <li>
          <div class="dropdown-item return-asset-btn" data-id="${data}" data-employee-id="${row.issued_employee_id}">
            <button class="btn btn-sm btn-outline-warning" type="button" title="Return">
              <i class="bi bi-box-arrow-in-left"></i>
            </button>
            <span>Return</span>
          </div>
        </li>`;
          }
          let scrapButton = "";
          if (!isScrapped) {
            scrapButton = `<li>
            <div class="dropdown-item scrap-asset-btn" data-id="${data}">
              <button class="btn btn-sm btn-outline-danger" type="button" title="Scrap">
                <i class="bi bi-x-circle"></i>
              </button>
              <span>Scrap</span>
            </div>
          </li>`;
          }
          return `
      <div class="btn-group">
        <button class="btn btn-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-pencil"></i>
        </button>
        <ul class="dropdown-menu">
          ${issueButton}
          ${returnButton}
          ${scrapButton}
          <li>
            <div class="dropdown-item update-asset-btn" data-id="${data}">
              <button class="btn btn-sm btn-outline-secondary" type="button" title="Update">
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
    $("#assetTypeFilter").val("");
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

  $(document).on("click", ".issue-asset-btn", function () {
    const rowData = table.row($(this).closest("tr")).data();
    setModal(rowData, "issued");
  });

  $(document).on("click", ".return-asset-btn", function () {
    const rowData = table.row($(this).closest("tr")).data();
    $("#issue_employee").val($(this).data("employee-id"));
    setModal(rowData, "returned");
  });

  $(document).on("click", ".scrap-asset-btn", function () {
    const rowData = table.row($(this).closest("tr")).data();
    setModal(rowData, "scrapped");
  });

  $("#manageAsset").on("submit", function (e) {
    e.preventDefault();

    let formData = {
      asset_id: $("#manageAsset").data("asset-id"),
      employee_id: $("#issue_employee").val(),
      event_type: $("#manageAsset").data("event_type"),
    };

    if ($("#manageAsset").data("event_type") == "returned") {
      formData.remark = $(".return-remark").val();
    }

    $.ajax({
      url: "/asset-history/manageAsset",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(formData),
      success: function (response) {
        clearValidationErrors();
        $("#manageAssetModal").modal("hide");
        $("#manageAsset")[0].reset();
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

  const stockTable = new DataTable("#assetStockTable", {
    searching: false,

    ajax: {
      url: "/assets/getStockData",
      dataSrc: "stock",
    },

    columns: [
      {
        data: "branch",
      },
      {
        data: "total_assets",
      },
      {
        data: "total_value",
        render: function (data) {
          return `₹${Number(data).toLocaleString("en-IN")}`;
        },
      },
    ],
    layout: {
      topStart: null,
      topEnd: null,
      bottomStart: "pageLength",
      bottomEnd: "paging",
    },

    ajax: {
      url: "/assets/getStockData",

      dataSrc: function (response) {
        $("#totalAssets").text(response.totalAssets);

        $("#totalValue").text(
          `₹${Number(response.totalValue).toLocaleString("en-IN")}`,
        );

        return response.stock;
      },
    },
  });
});

function setModal(rowData, type) {
  $("#issue_asset_name").text(rowData.asset_name);
  $("#issue_serial_number").text(rowData.serial_number);
  $("#issue_category").text(rowData.category_name);
  $("#issue_model").text(rowData.model);

  if (type == "issued") {
    $(".issueToEmployee").removeClass("d-none");
  }
  if (type == "returned") {
    $(".returnFromEmployee").removeClass("d-none");
    $(".issued-employee").val(rowData.issued_employee_name);
    $("#issue_employee").val();
    $(".issue-submit-btn").text("Continue to Return");
    $("#manageAssetModalLabel").text("Return asset from employee");
  }
  if (type == "scrapped") {
    $(".issue-submit-btn").text("Continue to Scrap");
    $("#manageAssetModalLabel").text("Scrap asset");
  }
  $("#manageAsset").data("asset-id", rowData.id).data("event_type", type);
  $("#manageAssetModal").modal("show");
}
