// Validación del formulario
document.getElementById("form-contacto").addEventListener("submit", function(e){
  e.preventDefault();
  let nombre = document.getElementById("nombre").value.trim();
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();

  if(nombre === "" || email === "" || mensaje === ""){
    alert("⚠️ Todos los campos son obligatorios");
    return;
  }

  if(!/\S+@\S+\.\S+/.test(email)){
    alert("⚠️ Ingresa un correo válido");
    return;
  }

  alert("✅ Mensaje enviado con éxito, gracias " + nombre + "!");
  document.getElementById("form-contacto").reset();
});
