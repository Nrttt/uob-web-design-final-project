"use strict";
var menuButton = document.getElementById("menu-toggle");
var mainNav = document.getElementById("main-nav");
function toggleMenu() {
  if (mainNav.getAttribute("class") === "main-nav") {
    mainNav.setAttribute("class", "main-nav open");
    menuButton.innerHTML = "إغلاق";
  } else {
    mainNav.setAttribute("class", "main-nav");
    menuButton.innerHTML = "القائمة";
  }
}
menuButton.addEventListener("click", toggleMenu);
var form = document.getElementById("contact-form");
function getError(id, value) {
  if (value.length === 0 || /^\s+$/.exec(value)) {
    return "هذا الحقل مطلوب.";
  }
  if (id === "name" && value.length < 3) {
    return "يجب أن يتكون الاسم من 3 أحرف على الأقل.";
  }
  if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.exec(value)) {
    return "يرجى إدخال بريد إلكتروني صحيح.";
  }
  if (id === "message" && value.length < 10) {
    return "يجب أن تتكون الرسالة من 10 أحرف على الأقل.";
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
    var text = document.createTextNode("شكراً لك يا " + name + "، تم التحقق من رسالتك بنجاح. هذا نموذج تجريبي، لذلك لم تُرسل الرسالة فعلياً.");
    success.appendChild(text);
    success.setAttribute("class", "success show");
    form.reset();
  } else {
    success.setAttribute("class", "success");
  }
  return false;
}
function recheckFields() {
  var fields = ["name", "email", "subject", "message"];
  for (var i = 0; i < fields.length; i++) {
    if (document.getElementById(fields[i] + "-field").getAttribute("class") === "field invalid") {
      checkField(fields[i]);
    }
  }
}
if (form) {
  form.onsubmit = sendMessage;
  form.addEventListener("input", recheckFields);
}
