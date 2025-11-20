 
    function showCapital(){
      let select = document.getElementById("country-select");
      let country = select.options[select.selectedIndex].text;
      let capital = select.value;
      document.getElementById("output").innerHTML = capital ? `${country} : ${capital}` : "";
    }
  