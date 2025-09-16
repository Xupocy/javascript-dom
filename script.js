let score=0,time=10,timer,auto=false;
const s=document.getElementById("score"),
      t=document.getElementById("time"),
      m=document.getElementById("msg"),
      p=document.getElementById("plus"),
      mi=document.getElementById("minus"),
      b=document.getElementById("buy");

function update(){
  s.textContent="Punkty: "+score;
  if(score===10)m.textContent="Gratulacje, masz 10 punktów!";
  if(score===50)m.textContent="Wow, 50 punktów, jesteś mistrzem klikora!";
}

function clicker(v){
  score+=v; 
  p.style.backgroundColor=mi.style.backgroundColor="#"+Math.floor(Math.random()*16777215).toString(16);
  update();
}

p.onclick=()=>clicker(1);
mi.onclick=()=>clicker(-1);

b.onclick=()=>{
  if(score>=20&&!auto){
    score-=20;auto=true;update();
    setInterval(()=>{score++;update()},1000);
  }
};

timer=setInterval(()=>{
  time--;t.textContent="Czas: "+time;
  if(time<=0){clearInterval(timer);p.disabled=mi.disabled=b.disabled=true;m.textContent="Koniec! Wynik: "+score;}
},1000);