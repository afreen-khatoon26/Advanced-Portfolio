async function getWeather(){

let city=document.getElementById("city").value;

let url=`https://wttr.in/${city}?format=j1`;

let response=await fetch(url);

let data=await response.json();

document.getElementById("result").innerHTML=
`
<h3>${city}</h3>
<p>Temperature: ${data.current_condition[0].temp_C} &deg;C</p>
<p>Humidity: ${data.current_condition[0].humidity}%</p>
<p>Wind Speed: ${data.current_condition[0].windspeedKmph} km/h</p>
`;

}