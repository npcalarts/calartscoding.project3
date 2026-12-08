// This code will toggle the class 'show-menu' on the body tag
// when an element (usually a <button>) with the class 'js-menu-trigger' is clicked
//
// In your HTML:
// <button class="js-menu-trigger">Toggle</button>

document.addEventListener('DOMContentLoaded', function() {
  var menuTrigger = document.querySelector('.js-menu-trigger');

  if (menuTrigger) {
    menuTrigger.addEventListener('click', function() {
      document.body.classList.toggle('show-menu');
    });
  }
});
document.addEventListener('DOMContentLoaded', function() {
  var items = Array.from(document.querySelectorAll('.item'));

  // Shuffle the list of rooms (Fisher-Yates)
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = items[i];
    items[i] = items[j];
    items[j] = temp;
  }

  // First half shake, second half get the pink overlay
  items.forEach(function(item, index) {
    if (index < items.length / 2) {
      item.classList.add('hover-shake');
    } else {
      item.classList.add('hover-pink');
    }
  });
});
document.addEventListener('DOMContentLoaded', function() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      entry.target.classList.toggle('in-view', entry.isIntersecting);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.item').forEach(function(item) {
    observer.observe(item);
  });
});