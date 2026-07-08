function showValidationErrors(errors) {
  clearValidationErrors();

  errors.reverse().forEach(function (err) {
    const field = $(`#${err.field}, [name="${err.field}"]`);
    field.addClass("is-invalid");
    field.siblings(".invalid-feedback").text(err.message);
  });
}

function clearValidationErrors() {
  $(".is-invalid").removeClass("is-invalid");
  $(".invalid-feedback").text("");
}