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
var pageLevel = 0;
var nextPage = "";
function showPage() {
  if (nextPage !== "" || pageLevel >= 10) {
    return;
  }
  pageLevel = pageLevel + 1;
  document.body.style.opacity = pageLevel / 10;
  setTimeout(showPage, 30);
}
function hidePage() {
  pageLevel = pageLevel - 1;
  document.body.style.opacity = pageLevel / 10;
  if (pageLevel > 0) {
    setTimeout(hidePage, 25);
  } else {
    window.location = nextPage;
  }
}
function leavePage(event) {
  var links = document.getElementsByTagName("a");
  for (var i = 0; i < links.length; i++) {
    if (links[i] === event.target) {
      nextPage = links[i].getAttribute("href");
    }
  }
  if (nextPage === "") {
    return true;
  }
  pageLevel = 10;
  hidePage();
  return false;
}
function restorePage() {
  nextPage = "";
  pageLevel = 10;
  document.body.style.opacity = 1;
}
var pageLinks = document.getElementsByTagName("a");
for (var i = 0; i < pageLinks.length; i++) {
  if (/\.html$/.exec(pageLinks[i].getAttribute("href"))) {
    pageLinks[i].onclick = leavePage;
  }
}
document.body.style.opacity = 0;
showPage();
window.addEventListener("pageshow", restorePage);
var topbar = document.getElementById("topbar");
var toTop = document.getElementById("to-top");
function checkScroll() {
  if (window.scrollY > 40) {
    topbar.setAttribute("class", "topbar scrolled");
  } else {
    topbar.setAttribute("class", "topbar");
  }
  if (window.scrollY > 600) {
    toTop.setAttribute("class", "to-top show");
  } else {
    toTop.setAttribute("class", "to-top");
  }
}
window.addEventListener("scroll", checkScroll);
var heroWord = document.getElementById("hero-word");
var words = ["العراق", "البيئة", "الزراعة", "الصحة", "الصناعة", "الطاقة"];
var wordIndex = 0;
var wordLevel = 10;
function hideWord() {
  wordLevel = wordLevel - 1;
  heroWord.style.opacity = wordLevel / 10;
  if (wordLevel > 0) {
    setTimeout(hideWord, 35);
  } else {
    wordIndex = wordIndex + 1;
    if (wordIndex === words.length) {
      wordIndex = 0;
    }
    heroWord.innerHTML = words[wordIndex];
    showWord();
  }
}
function showWord() {
  wordLevel = wordLevel + 1;
  heroWord.style.opacity = wordLevel / 10;
  if (wordLevel < 10) {
    setTimeout(showWord, 35);
  } else {
    setTimeout(hideWord, 2600);
  }
}
if (heroWord) {
  setTimeout(hideWord, 2600);
}
var thumbs = document.getElementById("thumbs");
var galleryPhoto = document.getElementById("gallery-photo");
var galleryCaption = document.getElementById("gallery-caption");
function revealPhoto() {
  galleryPhoto.style.opacity = 1;
}
function pickPhoto(event) {
  var buttons = thumbs.getElementsByTagName("button");
  var pictures = thumbs.getElementsByTagName("img");
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i] === event.target || pictures[i] === event.target) {
      var source = pictures[i].getAttribute("src");
      if (galleryPhoto.getAttribute("src") !== source) {
        galleryPhoto.style.opacity = 0.3;
        galleryPhoto.setAttribute("src", source);
        galleryPhoto.setAttribute("alt", pictures[i].getAttribute("alt"));
        galleryCaption.innerHTML = pictures[i].getAttribute("alt");
        setTimeout(revealPhoto, 150);
      }
      buttons[i].setAttribute("class", "thumb active");
    } else {
      buttons[i].setAttribute("class", "thumb");
    }
  }
}
if (thumbs) {
  var thumbButtons = thumbs.getElementsByTagName("button");
  for (var t = 0; t < thumbButtons.length; t++) {
    thumbButtons[t].addEventListener("mouseover", pickPhoto);
    thumbButtons[t].addEventListener("click", pickPhoto);
    thumbButtons[t].addEventListener("focus", pickPhoto);
  }
}
var faq = document.getElementById("faq");
function toggleAnswer(event) {
  var items = faq.getElementsByTagName("div");
  var questions = faq.getElementsByTagName("button");
  var signs = faq.getElementsByTagName("span");
  for (var i = 0; i < questions.length; i++) {
    if (questions[i] === event.target || signs[i] === event.target) {
      if (items[i].getAttribute("class") === "faq-item") {
        items[i].setAttribute("class", "faq-item open");
        signs[i].innerHTML = "&minus;";
      } else {
        items[i].setAttribute("class", "faq-item");
        signs[i].innerHTML = "+";
      }
    }
  }
}
if (faq) {
  var faqButtons = faq.getElementsByTagName("button");
  for (var q = 0; q < faqButtons.length; q++) {
    faqButtons[q].addEventListener("click", toggleAnswer);
  }
}
var form = document.getElementById("contact-form");
var messageBox = document.getElementById("message");
var messageCount = document.getElementById("message-count");
function countLetters() {
  messageCount.innerHTML = messageBox.value.length + " / 1000";
}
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
    countLetters();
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
  messageBox.addEventListener("input", countLetters);
}
