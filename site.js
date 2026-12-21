document.querySelectorAll('.compare input').forEach(i=>i.addEventListener('input',e=>{const p=e.target.value;e.target.parentElement.style.background=`linear-gradient(90deg,#746b60 ${p}%,#c79e6f ${p}%)`}));

const trust=document.querySelector(".trust"); const workstation=document.querySelector(".hero-shot"); if(trust&&workstation){trust.insertAdjacentElement("afterend",workstation);}
