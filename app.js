const btn = document.querySelector("button");
const result = document.querySelector("#output");
const inpt = document.querySelector("input");

btn.addEventListener("click", async () => {
  let country = document.querySelector("input").value;

  if (country === "") {
    alert("please enter some country name");
    return;
  }

  let inform = await getdata(country);

  if(!inform || !inform[0]){
    result.innerHTML = `<b>❌ Country not found</b>`;
  }

  // our output data.
  let cap = inform[0].capital;
  let popu = inform[0].population;
  let flag = inform[0].flag;
  let continent = inform[0].continents;

  result.innerHTML = `<img src = "${inform[0].flags.png}" alt="The flag of Germany is composed of three equal horizontal bands of black, red and gold.">`;

  print(cap, popu, continent);
});

function print(cap, pop, conti) {
  let p1 = document.createElement("p");
  p1.innerHTML = `<b>Capital :- </b>${cap}`;
  let p2 = document.createElement("p");
  p2.innerHTML = `<b>Population :- </b>${pop}`;
  let p3 = document.createElement("p");
  p3.innerHTML = `<b>Region :- </b>${conti}`;

  result.appendChild(p1);
  result.appendChild(p2);
  result.appendChild(p3);
}

async function getdata(country) {
  let url = `https://restcountries.com/v3.1/name/${country}`;

  try {
    let res = await fetch(url);
    let info = await res.json();
    return info;
  } catch (err) {
    console.log("Error occured");
  }
}
