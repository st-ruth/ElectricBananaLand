
document.getElementById("contact-link").addEventListener("click", function(e) {
  e.preventDefault();
  alert("President BanArne 555-555 555 55");
});

document.getElementById("find-link").addEventListener("click", function(e) {
  e.preventDefault();
  alert("Vi vill bo i en zwamp annars får vi kramp");
});

document.getElementById("about-link").addEventListener("click", function(e) {
  e.preventDefault();
  alert("Electric Banana Land är ett fiktivt zoo inspirerat av Electric Banana Band & deras låtar.");
});


function showInfo(animalName) {
  let info = "";
  switch(animalName) {
    case "Maja Piraya":
      info = "Maja Piraya\nTyp: Fisk\nFärg: Silvrig med röda tendenser\nFödd: 1998\nBeskrivning: Bitsk liten piraya. Gillar att lajja & hugga tag i en ...🍌.";
      break;
    case "Pelikan Pelle":
      info = "Pelikan Pelle\nTyp: Fågel\nFärg: Vit med inslag av smuts\nFödd: 1998\nBeskrivning: Käkar skräp & inte fisk. Är inte riktigt frisk.";
      break;
    case "Kameleonten Kim":
      info = "Kameleonten Kim\nTyp: Reptil\nFärg: Ibland röd, ibland blå\nFödd: 2006\nBeskrivning: En blandning av kamel & dront. En drontkamel eller nått sånt.";
      break;
    case "Taxen Fri":
      info = "Taxen Fri\nTyp: Hund\nFärg: Brun i diverse nyanser\nFödd: 1999\nBeskrivning: En lurvig tax. Positiv till max!";
      break;
  }
  alert(info);
}
