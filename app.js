
const data = [
  {name:"JAX",game:"Retro Bowl",score:9820},
  {name:"MVP",game:"Retro Bowl",score:9100},
  {name:"KING",game:"Clash Royale",score:8800}
];

function render(){
  const body = document.querySelector("#table tbody");
  body.innerHTML="";
  data.sort((a,b)=>b.score-a.score);
  data.forEach((d,i)=>{
    body.innerHTML+=`<tr><td>${i+1}</td><td>${d.name}</td><td>${d.game}</td><td>${d.score}</td></tr>`;
  });
}

document.getElementById("form").onsubmit=(e)=>{
  e.preventDefault();
  data.push({
    name:document.getElementById("name").value,
    game:document.getElementById("game").value,
    score:+document.getElementById("score").value
  });
  render();
};

render();
