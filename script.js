// Datos de los autores
const authors = {
  valeria: {
    name: "VALERIA PAZ ARANA",
    image: "img/val.png",
    description: "Hola, soy Valeria, tengo 17 años, vivo con mi mamá y generalmente con un familiar. Cumplo años en mayo. Me considero una persona algo social, pero también reservada; depende mucho de la energía de quienes me rodean. Soy organizada. Me gusta esforzarme por lo que quiero. Amo el gimnasio, el voleibol, la música (Soy versátil con mis gustos musicales.) y leer de vez en cuando. <br><br> Disfruto mucho la noche porque me inspira y me da calma. También, me gusta la Navidad en otros países, donde se ven ambientes decorados, cuidados y con detalles bonitos que me inspiran. Y sueño con poder viajar, crecer y construir una vida que me dé tranquilidad.",
    zip: "zip/Evidencias Valeria.zip"
  },
  yefer: {
    name: "YEFERSON MORENO GRANDA",
    image: "img/yefer.png",
    description: "Hola, soy Yeferson, un estudiante apasionado por la tecnología y la programación. Mi principal interés está en el desarrollo web, donde he adquirido experiencia creando páginas web sencillas utilizando componentes y estructuras que he ido desarrollando en clases anteriores. Disfruto explorar las posibilidades que ofrece la programación para crear.",
    zip: "zip/Evidencias Yeferson.zip"
  },
  nestor: {
    name: "NESTOR PUERTA GONZALES",
    image: "img/nestor.png",
    description: "Hola soy Néstor Luis, actualmente un estudiante del SENA de Desarrollo de Software, tengo mucho interés por los deportes específicamente me gusta mucho el fútbol y el voleibol, también me llama mucho la atención la música y ver series animadas.",
    zip: "zip/Evidencias Nestor.zip"
  }
};

// Event listeners para los enlaces de autores
document.querySelectorAll('a[data-author]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const authorKey = this.getAttribute('data-author');
    const data = authors[authorKey];

    // Llenar el modal
    document.getElementById('authorImage').src = data.image;
    document.getElementById('authorModalLabel').textContent = data.name;
    document.getElementById('authorDescription').innerHTML = data.description;
    document.getElementById('authorZipLink').href = data.zip;

    // Mostrar el modal
    const modal = new bootstrap.Modal(document.getElementById('authorModal'));
    modal.show();
  });
});