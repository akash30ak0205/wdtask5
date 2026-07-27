// Minimal JS: lazy-load images (IntersectionObserver) + small menu toggle
document.addEventListener('DOMContentLoaded',function(){
  var lazyImgs = [].slice.call(document.querySelectorAll('img.lazy'));
  if('IntersectionObserver' in window){
    let io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          let img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          io.unobserve(img);
        }
      });
    });
    lazyImgs.forEach(function(img){io.observe(img)});
  } else {
    // fallback: load all
    lazyImgs.forEach(function(img){img.src=img.dataset.src});
  }

  var toggle = document.getElementById('menuToggle');
  if(toggle){
    toggle.addEventListener('click',function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      // simple demo: show an alert to indicate action on small screens
      if(!expanded) console.log('Menu opened');
    });
  }
});
