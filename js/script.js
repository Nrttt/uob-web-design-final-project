"use strict";
var menuButton = document.getElementById("menu-toggle");
var mainNav = document.getElementById("main-nav");
function toggleMenu() {
  if (mainNav.getAttribute("class") === "main-nav") {
    mainNav.setAttribute("class", "main-nav open");
    menuButton.innerHTML = "Close";
  } else {
    mainNav.setAttribute("class", "main-nav");
    menuButton.innerHTML = "Menu";
  }
}
menuButton.addEventListener("click", toggleMenu);
var form = document.getElementById("contact-form");
function getError(id, value) {
  if (value.length === 0 || /^\s+$/.exec(value)) {
    return "This field is required.";
  }
  if (id === "name" && value.length < 3) {
    return "Your name should be at least 3 characters.";
  }
  if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.exec(value)) {
    return "Please enter a valid email address.";
  }
  if (id === "message" && value.length < 10) {
    return "Your message should be at least 10 characters.";
  }
  return "";
}
function checkField(id) {
  var message = getError(id, document.getElementById(id).value);
  var field = document.getElementById(id + "-field");
  document.getElementById(id + "-error").innerHTML = message;
  if (message === "") {
    field.setAttribute("class", "field");
    return true;
  }
  field.setAttribute("class", "field invalid");
  return false;
}
function sendMessage() {
  var fields = ["name", "email", "subject", "message"];
  var isValid = true;
  for (var i = 0; i < fields.length; i++) {
    if (!checkField(fields[i])) {
      isValid = false;
    }
  }
  var success = document.getElementById("success");
  success.innerHTML = "";
  if (isValid) {
    var name = document.getElementById("name").value;
    var text = document.createTextNode("Thank you, " + name + ". Your message is valid. This is a demo form, so nothing was sent.");
    success.appendChild(text);
    success.setAttribute("class", "success show");
    form.reset();
  } else {
    success.setAttribute("class", "success");
  }
  return false;
}
if (form) {
  form.onsubmit = sendMessage;
}
