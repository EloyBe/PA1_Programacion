// Validación formulario
document.getElementById("formContacto").addEventListener("submit", function(event){
  event.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const mensaje = document.getElementById("mensaje").value;

  if(nombre && email && mensaje){
    alert("Gracias por tu mensaje, " + nombre + ". Te responderemos pronto.");
    this.reset();
  } else {
    alert("Completa todos los campos.");
  }
});

// Botón ir arriba
const btnTop = document.getElementById("btnTop");
window.onscroll = function(){
  if(document.documentElement.scrollTop > 200){
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
};

btnTop.addEventListener("click", () => {
  window.scrollTo({top:0, behavior:"smooth"});
});
