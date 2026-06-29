const width = 700;
const height = 700;
const background = "#101044"
const margin = {
top: 20,
bottom: 200,
right: 60,
left: 30, 
};

function status_color(status) {
  if (status == "Active") {
    return "green"
  }
  if (status == "Retired") {
    return "darkgray"
  }
  if (status == "Deceased") {
    return "red"
  }
  if (status == "Management") {
    return "yellow"
  }
  return "black"
}

const menu_width = width
const menu_height = 200

div_vertical = d3.select("body").append("div").attr("class", "div-vertical")

const titulo = div_vertical.append("div").attr("class", "div-titulo")
titulo.append("h1").style("text-align", "center").text("Nasa Astronauts")
titulo.append("p").attr("class", "info-text").style("text-align", "center").text("Click on an astronaut for more information")

const menu = div_vertical.append("div").attr("class", "div-menu")
const boton4 = menu.append("div").attr("class", "div-boton").append("button").text("Reset");
menu.append("div").attr("class", "div-boton").append("p").attr("class", "info-text").text("Group by:");
const boton1 = menu.append("div").attr("class", "div-boton").append("button").text("Gender");
const boton2 = menu.append("div").attr("class", "div-boton").append("button").text("Military");
const boton3 = menu.append("div").attr("class", "div-boton").append("button").text("Country");
menu.append("div").attr("class", "div-boton").append("p").attr("class", "info-text").text("Programs:");
const boton5 = menu.append("div").attr("class", "div-boton").append("button").text("Challenger");
const boton6 = menu.append("div").attr("class", "div-boton").append("button").text("Gemini");
const boton7 = menu.append("div").attr("class", "div-boton").append("button").text("Endeavor");
const boton8 = menu.append("div").attr("class", "div-boton").append("button").text("Mercury");
const boton9 = menu.append("div").attr("class", "div-boton").append("button").text("Soyuz");
const boton10 = menu.append("div").attr("class", "div-boton").append("button").text("Columbia");
const boton11 = menu.append("div").attr("class", "div-boton").append("button").text("Skylab");
const boton12 = menu.append("div").attr("class", "div-boton").append("button").text("Apollo");
const boton13 = menu.append("div").attr("class", "div-boton").append("button").text("Atlantis");
const boton14 = menu.append("div").attr("class", "div-boton").append("button").text("Discovery");
let switch5 = 0; let switch6 = 0; let switch7 = 0; let switch8 = 0; let switch9 = 0; let switch10 = 0;
let switch11 = 0; let switch12 = 0; let switch13 = 0; let switch14 = 0;
let switches = { "Challenger": false, "Gemini": false, "Endeavor": false, "Mercury": false, "Soyuz": false, 
                  "Columbia": false, "Skylab": false, "Apollo": false, "Atlantis": false, "Discovery": false};

let botones = { "Challenger": boton5, "Gemini": boton6, "Endeavor": boton7, "Mercury": boton8, "Soyuz": boton9, 
                  "Columbia": boton10, "Skylab": boton11, "Apollo": boton12, "Atlantis": boton13, "Discovery": boton14};

const grafico = div_vertical.append("div").attr("class", "div-grafico")

const circles = grafico.append("div").attr("class", "div-circles")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

let x1 = 10
circles.append("circle").attr("cx", x1).attr("cy", 10)
    .attr("r", 5)
    .attr("fill", "transparent")
    .attr("stroke", "green")
    .attr("stroke-width", 4)
circles.append("text").attr("class", "clave").attr("x", x1 + 15).attr("y", 15).text("Active")

x1 = 90
circles.append("circle").attr("cx", x1).attr("cy", 10)
    .attr("r", 5)
    .attr("fill", "transparent")
    .attr("stroke", "yellow")
    .attr("stroke-width", 4)
circles.append("text").attr("class", "clave").attr("x", x1 + 15).attr("y", 15).text("Management")

x1 += 120
circles.append("circle").attr("cx", x1).attr("cy", 10)
    .attr("r", 5)
    .attr("fill", "transparent")
    .attr("stroke", "darkgray")
    .attr("stroke-width", 4)
circles.append("text").attr("class", "clave").attr("x", x1 + 15).attr("y", 15).text("Retired")

x1 += 80
circles.append("circle").attr("cx", x1).attr("cy", 10)
    .attr("r", 5)
    .attr("fill", "transparent")
    .attr("stroke", "red")
    .attr("stroke-width", 4)
circles.append("text").attr("class", "clave").attr("x", x1 + 15).attr("y", 15).text("Deceased")

const categoria_height = height - margin.bottom + 50
const categoria1 = circles.append("text").attr("class", "categoria")
.attr("x", 0).attr("y", categoria_height).text("")
const categoria2 = circles.append("text").attr("class", "categoria")
.attr("x", 0).attr("y", categoria_height).text("")
const categoria3 = circles.append("text").attr("class", "categoria")
.attr("x", 0).attr("y", categoria_height).text("")
const categoria4 = circles.append("text").attr("class", "categoria")
.attr("x", 0).attr("y", categoria_height).text("")
const categoria5 = circles.append("text").attr("class", "categoria")
.attr("x", 0).attr("y", categoria_height).text("")


const info = grafico.append("div").attr("class", "div-info")
const nombre = info.append("div").attr("class", "div-nombre").append("h2").attr("class", "info-text")
const bio = info.append("div").attr("class", "div-bio")

const namep = bio.append("p").attr("class", "info-text")
const statusp = bio.append("p").attr("class", "info-text")
const genderp = bio.append("p").attr("class", "info-text")
const birth = bio.append("p").attr("class", "info-text")
const studies = bio.append("p").attr("class", "info-text")
const majors = bio.append("p").attr("class", "info-text")
const education = bio.append("p").attr("class", "info-text")
const military = bio.append("p").attr("class", "info-text")
const spaceflights = bio.append("p").attr("class", "info-text")
const missions = bio.append("p").attr("class", "info-text")
const death = bio.append("p").attr("class", "info-text")

div_creditos = div_vertical.append("div").attr("class", "div-creditos")
div_creditos.append("text").attr("class", "creditos").text("July 2021 - Made by Felipe Mitjans Prieto  -  felipemitjansp@gmail.com")
div_creditos.append("br")
div_creditos.append("text").attr("class", "creditos").text("Data from ")
div_creditos.append("a").attr("class", "creditos")
.attr("href", "https://www.kaggle.com/nasa/astronaut-yearbook").text("https://www.kaggle.com/nasa/astronaut-yearbook")
// div_creditos.append("text").attr("class", "creditos").text("felipemitjansp@gmail.com").attr("x", 100).attr("y", 100)
// div_creditos.append("text").attr("class", "clave").attr("x", x1 + 15).attr("y", 15).text("Management")

function showbio(d) {
  namep.text(`Name: ${d.Name}`)
  genderp.text(d.Gender)
  statusp.text(d.Status)
  birth.text(`Born: ${d["Birth Place"]}, ${d["Birth Date"]}`)
  //studies.text("Studies:")
  majors.text(`Studies: ${d["Undergraduate Major"]}, ${d["Graduate Major"]}`)
  education.text(`Alma Mater: ${d["Alma Mater"]}`)
  if (d.Military == "True") {
    military.text(d["Military Branch"])
  }
  spaceflights.text(`Space flight: ${d["Space Flight (hr)"]} hrs`)
  missions.text(`Missions: ${d.Missions}`)
  if (d["Death Date"] != "" && d["Death Mission"] == "") {
    death.text(`Died ${d["Death Date"]}`)
  }
  else if (d["Death Date"] != "" && d["Death Mission"] != "") {
    death.text(`Died on mission ${d["Death Mission"]}, ${d["Death Date"]}`)
  }
  else {death.text("")}
}

const margen = circles.append("g")
margen.attr("transform", `translate(${margin.left} ${margin.top})`);

const escala_width = d3
  .scaleLinear()
  .domain([0, 20])
  .range([0, width - margin.left - margin.right]);

const escala_height = d3
  .scaleLinear()
  .domain([0, 20])
  .range([height - margin.top - margin.bottom, 0]);


function eval_opacity(switches) {
  for(const mission_name in switches) {
    if (switches[mission_name]) {
      margen.selectAll("circle")
    .filter((d, i) => {return !d.Missions.includes(mission_name)})
    .transition()
    .style("opacity", 0.2)
    }
  }
}

function change_opacity(mission, switches, botones) {
  let boton = botones[mission]
  switches[mission] = !switches[mission]
  if (switches[mission]) {boton.style("background", "dimgray")}
  else {boton.style("background", "white")}
  margen.selectAll("circle").transition().style("opacity", 1)
  eval_opacity(switches)
  }

function joinInicial(datos) {
  margen
    .selectAll("circle")
    .data(datos, (d) => d.Name)
    .join("circle")
    .attr("cx", (_, i) => escala_width(i % 20))
    .attr("cy", (_, i) => escala_height(Math.floor(i / 20)))
    .attr("r", 5)
    .attr("fill", "transparent")
    .attr("stroke", (d) => status_color(d.Status))
    .attr("stroke-width", 4)
    .on("mouseenter", (e, d) => {
      nombre.text(d.Name)
    })
    .on("mouseleave", (e, d) => {
    })
    .on("click", (e,d ) => {
      showbio(d)
    })
}
{/* <div class="tooltip">Hover over me
  <span class="tooltiptext">Tooltip text</span>
</div> */}
function joinRepetido(datos) {
  // switch5 = change_opacity("Challenger", 1, boton5)
  // switch6 = change_opacity("Gemini", 1, boton6)
  // switch7 = change_opacity("Endeavor", 1, boton7)
  // switch8 = change_opacity("Mercury", 1, boton8)
  // switch9 = change_opacity("Soyuz", 1, boton9)
  // switch10 = change_opacity("Columbia", 1, boton10)
  // switch11 = change_opacity("Skylab", 1, boton11)
  // switch12 = change_opacity("Apollo", 1, boton12)
  // switch13 = change_opacity("Atlantis", 1, boton13)
  // switch14 = change_opacity("Discovery", 1, boton14)

  margen
    .selectAll("circle")
    .transition()
    .duration(500)
    .attr("cx", (_, i) => escala_width(i % 20))
    .attr("cy", (_, i) => escala_height(Math.floor(i / 20)))
    .style("opacity", 1)

  categoria1.attr("x", 0).attr("y", categoria_height).text("")
  categoria2.attr("x", 0).attr("y", categoria_height).text("")
  categoria3.attr("x", 0).attr("y", categoria_height).text("")
  categoria4.attr("x", 0).attr("y", categoria_height).text("")
  categoria5.attr("x", 0).attr("y", categoria_height).text("")
  
  for(let mission_name in switches) {
    switches[mission_name] = 0
    botones[mission_name].style("background", "white")
  }

}

function gender_vis (datos) {
  function indexer (d, i) {
    let counter = 0
    for (let a = 0; a <= i; a++) {
      element = datos[a]
      if (element.Gender == d.Gender) {
        counter += 1
      }
    }
    return counter - 1
  }

  function position (d, index) {
    if (d.Gender == "Male") {
      posx = index % 16
      posy = Math.floor(index / 16)
      }
    else {
      posx = 17 + (index % 3)
      posy = Math.floor(index / 16)
    }
    return [posx, posy]
    }
  
  margen.selectAll("circle")
  .transition()
  .duration(500)
  .attr("cx", (d, i) => escala_width(position(d, indexer(d, i))[0]))
  .attr("cy", (d, i) => escala_height(position(d, indexer(d, i))[1]))
  
  categoria1.attr("x", escala_width(8)).text("MALE")
  categoria2.attr("x", escala_width(18)).text("FEMALE")
  categoria3.text("")
  categoria4.text("")
  categoria5.text("")
  
}

function military_vis (datos) {
  function indexer (d, i) {
    let counter = 0
    for (let a = 0; a <= i; a++) {
      element = datos[a]
      if (element.Military == d.Military) {
        counter += 1
      }
    }
    return counter - 1
  }

  function position (d, index) {
    if (d.Military == "True") {
      posx = index % 11
      posy = Math.floor(index / 11)
      }
    else {
      posx = 12 + (index % 8)
      posy = Math.floor(index / 11)
    }
    return [posx, posy]
    }
  
  margen.selectAll("circle")
  .transition()
  .duration(500)
  .attr("cx", (d, i) => escala_width(position(d, indexer(d, i))[0]))
  .attr("cy", (d, i) => escala_height(position(d, indexer(d, i))[1]))

  categoria1.attr("x", escala_width(5.5)).text("MILITARY")
  categoria2.attr("x", escala_width(16)).text("CIVILIAN")
  categoria3.text("")
  categoria4.text("")
  categoria5.text("")
  
}

function country_vis (datos) {
  const escala_especial = d3
  .scaleLinear()
  .domain([0, 24])
  .range([0, width - margin.left - margin.right]);

  function indexer (d, i) {
    let counter = 0
    for (let a = 0; a <= i; a++) {
      element = datos[a]
      if (element.Country == d.Country) {
        counter += 1
      }
    }
    return counter - 1
  }

  function position (d, index) {
    if (d.Country == "US") {
      posx = index % 17
      posy = Math.floor(index / 17)
      }
    else if (d.Country == "England") {
      posx = 18
      posy = index
    }
    else if (d.Country == "Australia") {
      posx = 20
      posy = index
    }
    else if (d.Country == "China") {
      posx = 22
      posy = index
    }
    else if (d.Country == "Other") {
      posx = 24
      posy = index
    }
    if (d.Country == "England") {
    }
    return [posx, posy]
    }
  
  margen.selectAll("circle")
  .transition()
  .duration(500)
  .attr("cx", (d, i) => escala_especial(position(d, indexer(d, i))[0]))
  .attr("cy", (d, i) => escala_height(position(d, indexer(d, i))[1]))

  categoria1.attr("x", escala_width(8)).text("US")
  categoria2.attr("x", escala_width(14)).text("ENGLAND")
  categoria3.attr("x", escala_width(15.5)).attr("y", categoria_height + 30).text("AUSTRALIA")
  categoria4.attr("x", escala_width(18)).text("CHINA")
  categoria5.attr("x", escala_width(20)).attr("y", categoria_height + 30).text("OTHERS")
}


d3.csv("astronautas2.csv")
  .then((datos) => {
    joinInicial(datos);
    boton4.on("click", () => joinRepetido(datos))
    boton1.on("click", () => gender_vis(datos))
    boton2.on("click", () => military_vis(datos))
    boton3.on("click", () => country_vis(datos))
    boton5.on("click", () => change_opacity("Challenger", switches, botones))
    boton6.on("click", () => change_opacity("Gemini", switches, botones))
    boton7.on("click", () => change_opacity("Endeavor", switches, botones))
    boton8.on("click", () => change_opacity("Mercury", switches, botones))
    boton9.on("click", () => change_opacity("Soyuz", switches, botones))
    boton10.on("click", () => change_opacity("Columbia", switches, botones))
    boton11.on("click", () => change_opacity("Skylab", switches, botones))
    boton12.on("click", () => change_opacity("Apollo", switches, botones))
    boton13.on("click", () => change_opacity("Atlantis", switches, botones))
    boton14.on("click", () => change_opacity("Discovery", switches, botones))
    
  })
  .catch((error) => console.log(error));
//   const boton5 = menu.append("div").attr("class", "div-boton").append("button").text("Challenger");
// const boton6 = menu.append("div").attr("class", "div-boton").append("button").text("Gemini");
// const boton7 = menu.append("div").attr("class", "div-boton").append("button").text("Endeavor");
// const boton8 = menu.append("div").attr("class", "div-boton").append("button").text("Mercury");
// const boton9 = menu.append("div").attr("class", "div-boton").append("button").text("Soyuz");
// const boton10 = menu.append("div").attr("class", "div-boton").append("button").text("Columbia");
// const boton11 = menu.append("div").attr("class", "div-boton").append("button").text("Skylab");
// const boton12 = menu.append("div").attr("class", "div-boton").append("button").text("Apollo");
// const boton13 = menu.append("div").attr("class", "div-boton").append("button").text("Atlantis");
// const boton14 = menu.append("div").attr("class", "div-boton").append("button").text("Discovery");