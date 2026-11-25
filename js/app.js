const links = document.querySelectorAll('.sidebar a[href^="#"]');

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    links.forEach((l) => {
        l.classList.remove("active")
    });

    link.classList.add("active");
    console.log(link)

    
  });
});


