function getWeather() {
  const city = document.getElementById("city").value;
  const result = document.getElementById("result");

  if (!city) return;

  result.innerHTML = `
    <div class="card">
      <h2>${city}</h2>
      <p>Temperature: 25°C</p>
      <p>Condition: Clear Sky</p>
    </div>
  `;
}

  