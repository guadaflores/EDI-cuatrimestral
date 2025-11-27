// Función para sumar votos 
function sumarVoto(boton) {
  const propuesta = boton.closest('.propuesta'); //buscar el elemento padre
  const contador = propuesta.querySelector('.contador span');
  if (contador) { 
    let count = parseInt(contador.textContent, 10); //sis decimal
    count++;
    contador.textContent = count; //pone el valor del contador en texto
  }
}


// toda la funcion es para dos botones, uno es de la pagina solicitudes
//  (para agregar un comentario a una slicitud que publicó alguiwn más,
//  y el otro es de la pag publicar (para escribir una slicitud)
function agregarComentario(boton) {  
  // botón es el de "Enviar solicitud" de la pag
  const esSolicitudPrincipal = boton.closest('.solicitud') && !boton.closest('.propuesta');
//contenedor mas cercano

  if (esSolicitudPrincipal) { 
    const input = document.getElementById('solicitud-input');//publicar
    if (input && input.value.trim() !== '') { 
      //elimina los espacios en blanco al principio y al final
      
      window.location.href = 'confirmacion.html';
    }
  
  } else { //si no...
    // Es un botón de "Comentar" no de "Enviar solicitud"
    let input, commentList; //contenerdor de los comentarios
    const acciones = boton.closest('.acciones');
    if (acciones) {
      input = acciones.querySelector('.comentario-input');
      const propuesta = boton.closest('.propuesta');
      if (propuesta) {
        commentList = propuesta.querySelector('.comment-list');
 //Asigna este contenedor a la variable commentList, 
 // que luego se usará para agregar el nuevo comentario al DOM.
      }
    }

    if (input && commentList && input.value.trim() !== '') {
      const newComment = document.createElement('div');
      newComment.className = 'comentario';
      newComment.innerHTML = `<p>${input.value}</p>`;
      commentList.appendChild(newComment);//Agregá este elemento como hijo del contenedor
      input.value = '';
    }
  }
}


