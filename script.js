document
.getElementById(
"searchBtn"
)
.addEventListener(
"click",
getWeather
);

document
.getElementById(
"resetBtn"
)
.addEventListener(
"click",
resetWeather
);

async function getWeather(){

const city =
document
.getElementById(
"city"
).value;

if(city===""){

alert(
"Enter city"
);

return;

}

const url =
`https://wttr.in/${city}?format=j1`;

try{

const response =
await fetch(url);

const data =
await response.json();

document
.getElementById(
"cityName"
).innerText =
city;

document
.getElementById(
"temp"
).innerText =
`🌡 Temp:
${data.current_condition[0].temp_C}°C`;

document
.getElementById(
"condition"
).innerText =
`☁ ${
data.current_condition[0]
.weatherDesc[0]
.value
}`;

}

catch{

alert(
"Weather not found"
);

}

}

function resetWeather(){

document
.getElementById(
"city"
).value =
"";

document
.getElementById(
"cityName"
).innerText =
"";

document
.getElementById(
"temp"
).innerText =
"";

document
.getElementById(
"condition"
).innerText =
"";

}