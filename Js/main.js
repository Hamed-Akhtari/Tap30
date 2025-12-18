 const toggler = document.querySelector(".nav__toggler");
 const navbar = document.querySelector(".nav");
 toggler.addEventListener("click" , (e) => {
     console.log("clicked");
     navbar.classList.toggle("nav__expanded");
 });



const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");
tabs.forEach((tab) => {
    tab.addEventListener("click" , (e) => {
        const targetTabContent = document.querySelector(`#${tab.dataset.tabTarget}`);
        
        //remove pervious actived classes
        tabs.forEach((tab) => tab.classList.remove("active"));
        tabContents.forEach((tabContent) => tabContent.classList.remove("active"));
        
        //add pervious actived classes
        tab.classList.add("active");
        targetTabContent.classList.add("active");
    });
});




var acc = document.getElementsByClassName("accordion__header");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    /* Toggle between adding and removing the "active" class,
    to highlight the button that controls the panel */
    this.classList.toggle("accordion__active");
    

    /* Toggle between hiding and showing the active panel */
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}