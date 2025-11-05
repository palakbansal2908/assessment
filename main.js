document.addEventListener("DOMContentLoaded", function () {
  const text = "ManuLibrary – Your Personal Knowledge Hub"; 
  const headingDiv = document.querySelector(".heading"); 
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      headingDiv.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 70);
    }
  }

  typeWriter();

  // =============== Mobile Menu Toggle ===============
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  const links = navLinks.querySelectorAll("a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");
    });
  });
});
