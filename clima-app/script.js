function obtenerClima() {
  const ciudad = document.getElementById("ciudad").value;

  const apiKey = "2f0fd55f142077fa18e02626fd78dedc"; 

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod == 200 || data.cod == "200") {
        mostrarClima(data);
      } else {
        document.getElementById("resultado").innerHTML = "Ciudad no encontrada";
      }
    });
}

function mostrarClima(data) {
  const temp = data.main.temp;
  const descripcion = data.weather[0].description;

  document.getElementById("resultado").innerHTML = `
    <h2>${data.name}</h2>
    <p>Temperatura: ${temp} °C</p>
    <p>${descripcion.toUpperCase()}</p>
  `;
}