// Opens and closes the section help popup on admin pages (see core/admin_help.py).
document.addEventListener("click", function (event) {
  var opener = event.target.closest("[data-help-open]");
  if (opener) {
    var dialog = document.getElementById(opener.getAttribute("data-help-open"));
    if (dialog && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
    return;
  }
  var closer = event.target.closest("[data-help-close]");
  if (closer) {
    closer.closest("dialog").close();
    return;
  }
  // A click on the dark backdrop (outside the help box) closes it too.
  if (event.target.matches("dialog.section-help")) {
    event.target.close();
  }
});
