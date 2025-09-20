window.addEventListener("scroll", function() {
      let navbar = document.getElementsByClassName("navbar");
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });