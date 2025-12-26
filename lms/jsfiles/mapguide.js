function searchlocation(){
const place=document.getElementById("searchbar").value;
if(place.trim===""){
    alert("please enter a location");
    return;
}
let query=place.replace(/ /g,"+");
      //update iframe with search query
      document.getElementById("mapFrame").src="https://www.google.com/maps?q="+query+"&output=embed";
}
