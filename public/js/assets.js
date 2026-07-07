
$(document).ready(function () {

//     const table =  new DataTable("#example", {
//     searching: false,
//     ajax:{
//             url: '/employees/getEmployeesData',
//             dataSrc: 'data'
//         },
//     columns: [
//         { data: 'name' },
//         { data: 'email' },
//         { data: 'department' },
//         { data: 'designation' }
//     ],
//     layout: {
//         topStart: null,
//         topEnd: null,
//         bottomStart: 'pageLength',
//         bottomEnd: 'paging'
//     }
//   });

  $('#searchBtn').on('click', function () {
    const value = $('#searchInput').val();
    table.ajax.url(`/assets/getAssetsData?search=${encodeURIComponent(value)}`).load();
  });

});
