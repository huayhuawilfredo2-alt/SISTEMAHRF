function alertMode(){
  document.body.style.background = "#200";
  setTimeout(()=> document.body.style.background="#02060a",1000);
}

const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.onresult = function(event){
  let text = event.results[0][0].transcript.toLowerCase();

  if(text.includes("notas")) openApp("notes");
  if(text.includes("audio")) openApp("audio");
  if(text.includes("video")) openApp("video");
}

recognition.start();

/* MAPA DINAMICO */
setInterval(()=>{
  const points = document.querySelectorAll(".point");
  points.forEach(p=>{
    p.style.top = Math.random()*100+"%";
    p.style.left = Math.random()*100+"%";
  });
},3000);

/* IA PREDICCION */
setInterval(()=>{
  let risk = Math.random();

  let msg = "Sistema estable";
  if(risk > 0.6) msg = "Posible sobrecarga en 2 min ⚠";
  if(risk > 0.85) msg = "FALLA INMINENTE 🔴";

  document.getElementById("prediction").innerText = msg;
},4000);

/* RELOJ */
function updateClock(){
  const now = new Date();
  document.getElementById("clock").innerHTML = now.toLocaleTimeString();
  document.getElementById("date").innerHTML = now.toLocaleDateString();
}
setInterval(updateClock,1000);

/* APPS */
function openApp(app){
  const content = document.getElementById("appContent");

  if(app === "notes"){
    content.innerHTML = `<textarea id="notes" style="width:100%; height:120px; background:#000; color:#00f7ff;"></textarea>`;
    const notes = document.getElementById("notes");
    notes.value = localStorage.getItem("misNotas") || "";
    notes.addEventListener("input", ()=>{
      localStorage.setItem("misNotas", notes.value);
    });
  }

  if(app === "audio"){
    content.innerHTML = `<audio controls style="width:100%;">
      <source src="https://www.w3schools.com/html/horse.mp3">
    </audio>`;
  }

  if(app === "video"){
    content.innerHTML = `<video controls width="100%">
      <source src="https://www.w3schools.com/html/mov_bbb.mp4">
    </video>`;
  }
}

/* CHART */
new Chart(document.getElementById("chart"),{
  type:"line",
  data:{
    labels:["1","2","3","4","5","6"],
    datasets:[{
      data:[12,19,10,25,22,30],
      borderColor:"#00f7ff",
      tension:0.4
    }]
  },
  options:{
    plugins:{legend:{display:false}},
    scales:{
      x:{ticks:{color:"#00f7ff"}},
      y:{ticks:{color:"#00f7ff"}}
    }
  }
});

/* NETWORK */
setInterval(()=>{
  let d=Math.random()*100;
  document.getElementById("ping").innerText=Math.floor(Math.random()*100);
  document.getElementById("down").innerText=d.toFixed(1);
  document.getElementById("up").innerText=(Math.random()*50).toFixed(1);
  document.getElementById("netBar").style.width=d+"%";
},2000);

/* AI */
setInterval(()=>{
  let cpu=Math.random()*100;
  let ram=Math.random()*100;
  let disk=Math.random()*100;

  document.getElementById("aiCpu").innerText=Math.floor(cpu);
  document.getElementById("aiRam").innerText=Math.floor(ram);
  document.getElementById("aiDisk").innerText=Math.floor(disk);

  let status="STABLE";
  if(cpu>80) status="HIGH LOAD ⚠";
  if(cpu>90) status="CRITICAL 🔴";

  document.getElementById("aiStatus").innerText="Estado: "+status;
  document.getElementById("aiBar").style.width=cpu+"%";
},3000);

/* ===== HORAS MUNDIALES ===== */
function updateWorldTime(){
  const options = { hour:'2-digit', minute:'2-digit', second:'2-digit' };

  document.getElementById("peTime").innerText =
    new Date().toLocaleTimeString("es-PE", {timeZone:"America/Lima", ...options});

  document.getElementById("esTime").innerText =
    new Date().toLocaleTimeString("es-ES", {timeZone:"Europe/Madrid", ...options});

  document.getElementById("ruTime").innerText =
    new Date().toLocaleTimeString("ru-RU", {timeZone:"Europe/Moscow", ...options});

  document.getElementById("usTime").innerText =
    new Date().toLocaleTimeString("en-US", {timeZone:"America/New_York", ...options});

  document.getElementById("cnTime").innerText =
    new Date().toLocaleTimeString("zh-CN", {timeZone:"Asia/Shanghai", ...options});
}
setInterval(updateWorldTime,1000);

/* ===== CLIMA SIMULADO ===== */
function randomTemp(){
  return (Math.random()*15 + 10).toFixed(1) + "°C";
}

function updateWeather(){
  document.getElementById("peTemp").innerText = randomTemp();
  document.getElementById("esTemp").innerText = randomTemp();
  document.getElementById("ruTemp").innerText = randomTemp();
  document.getElementById("usTemp").innerText = randomTemp();
  document.getElementById("cnTemp").innerText = randomTemp();

  document.getElementById("globalBar").style.width =
    Math.floor(Math.random()*100) + "%";
}
setInterval(updateWeather,4000);

/* CYBER SECURITY */
setInterval(()=>{
  let attacks = Math.floor(Math.random()*10);
  document.getElementById("attacks").innerText = attacks;

  let status = "SECURE";
  if(attacks > 5) status = "WARNING ⚠";
  if(attacks > 8) status = "UNDER ATTACK 🔴";

  document.getElementById("secStatus").innerText = status;
  document.getElementById("ip").innerText =
    Math.floor(Math.random()*255)+"."+Math.floor(Math.random()*255)+"."+Math.floor(Math.random()*255)+"."+Math.floor(Math.random()*255);

  document.getElementById("secBar").style.width = (attacks*10)+"%";
},3000);