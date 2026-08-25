$(document).ready(function () {
  const table = new DataTable("#assetHistoryTable", {
    searching: false,

    ajax: {
      url: "/asset-history/searchHistory",
      dataSrc: "assetsHistory",
    },

    columns: [
      {
        data: "asset.asset_name",
      },
      {
        data: "asset.serial_number",
      },
      {
        data: "asset.category.category_name",
      },
      {
        data: null,
        render: function (data, type, row) {
          if (row.event_type === "issued") {
            return `<span class="badge rounded-pill text-bg-success">Issued to ${row.employee.name}</span>`;
          }

          if (row.event_type === "returned") {
            return `<span class="badge rounded-pill text-bg-warning">Returned from ${row.employee.name}</span>`;
          }

          if (row.event_type === "scrapped") {
            return `<span class="badge rounded-pill text-bg-danger">Scrapped</span>`;
          }

          if (row.event_type === "purchased") {
            return `<span class="badge rounded-pill text-bg-info">Purchased</span>`;

          }

          return row.event_type;
        },
      },
      {
        data: "remark",
        defaultContent: "-",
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
    table.ajax
      .url(`/asset-history/searchHistory?search=${encodeURIComponent(value)}`)
      .load();
  });
});
