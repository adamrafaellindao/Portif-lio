let check = document.getElementById("Switch")

function Switchbtn(){
  if(check.checked){
    document.body.classList.add("darkmode")
    localStorage.setItem("Modo", "escuro")}

    else{
      document.body.classList.remove("darkmode")
      localStorage.setItem("Modo", "claro")}
}

addEventListener("DOMContentLoaded", ()=>{
  let status = localStorage.getItem("Modo")
  
if (status === "escuro"){
  check.checked = true
}
else { 
  check.checked = false
}
Switchbtn()
})



function toggleSkillsResp() {
  const contSkillsResp = document.getElementById("cont_skills_resp");
  contSkillsResp.classList.toggle("show_skills");
}

addEventListener("DOMContentLoaded", ()=>{
  let status = localStorage.getItem("Modo")
  
if (status === "escuro"){
  check.checked = true
}
else { 
  check.checked = false
}
Switchbtn()

if (window.matchMedia("(max-width: 550px)").matches) {
    const fileBoxResp = document.querySelector(".img1_resp");
    if (fileBoxResp) {
        fileBoxResp.addEventListener("click", toggleSkillsResp);
    }
}
})