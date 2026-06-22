// Página interactiva de cumpleaños para Antonella
// Comentarios indican dónde personalizar imágenes, textos y la canción.

document.addEventListener('DOMContentLoaded', ()=>{
  const openGift = document.getElementById('openGift')
  const content = document.getElementById('content')
  const menuButtons = document.querySelectorAll('.menu button')
  const panels = document.querySelectorAll('.panel')
  const typedCarta = document.getElementById('typedCarta')
  const typedSecret = document.getElementById('typedSecret')
  const replayCarta = document.getElementById('replayCarta')
  const list21 = document.getElementById('list21')
  const galleryImgs = document.querySelectorAll('.thumb')
  const modal = document.getElementById('modal')
  const modalImg = document.getElementById('modalImg')
  const closeModal = document.getElementById('closeModal')
  const startDate = document.getElementById('startDate')
  const timeTogether = document.getElementById('timeTogether')
  const saveDate = document.getElementById('saveDate')
  const resetDate = document.getElementById('resetDate')
  const dreamsText = document.getElementById('dreamsText')
  const revealSecret = document.getElementById('revealSecret')

  // Texto de la carta principal (personaliza aquí si quieres)
  const cartaText = `Mi querida Antonella,

Hoy, mientras celebramos tus 21 años, me detengo a pensar en cada risa compartida, en cada silencio cómplice y en cada momento que ha dibujado nuestra historia. Gracias por ser como eres: valiente, dulce y llena de luz. Espero que este día te abrace con la misma ternura con la que tú abrazas mi vida.`

  // Texto secreto profundo (editar aquí)
  const secretText = `Antonella,

Hay encuentros que parecen escritos por el tiempo; el nuestro es uno de ellos. Cada recuerdo contigo es un faro que ilumina lo que realmente importa: la ternura de los detalles, el coraje para soñar y la promesa de seguir juntos. Quiero construir una vida donde cada proyecto sea una excusa para mirarte y cada día un nuevo capítulo de nuestra historia. Te amo profundamente.`

  // 21 mensajes románticos para la sección (personalizables)
  const messages21 = [
    'Amo tu sonrisa, que alegra mis días.',
    'Amo tu risa contagiosa en las mañanas.',
    'Amo cómo me escuchas incluso en silencio.',
    'Amo tus ojos llenos de curiosidad.',
    'Amo tus manos cuando me sostienen.',
    'Amo que me inspires a ser mejor.',
    'Amo tus pequeñas celebraciones diarias.',
    'Amo que conviertas lo simple en especial.',
    'Amo tu forma de cuidar a los que quieres.',
    'Amo nuestras conversaciones hasta tarde.',
    'Amo que confíes en mí.',
    'Amo tus abrazos reconfortantes.',
    'Amo cuando soñamos juntos despiertos.',
    'Amo tus ocurrencias que me sorprenden.',
    'Amo celebrar tus metas y apoyarte.',
    'Amo tu energía creativa y tierna.',
    'Amo que seas mi compañera de aventuras.',
    'Amo cada recuerdo que construimos.',
    'Amo cómo transformas mis días grises.',
    'Amo tu autenticidad y tu corazón grande.',
    'Amo celebrar tus 21 años a tu lado.'
  ]

  // Generar lista 21
  messages21.forEach(msg=>{
    const li = document.createElement('li')
    li.textContent = msg
    list21.appendChild(li)
  })

  // Máquina de escribir simple
  function typeEffect(element, text, speed=30, callback){
    element.textContent = ''
    let i=0
    const timer = setInterval(()=>{
      element.textContent += text.charAt(i)
      i++
      if(i>text.length-1){ clearInterval(timer); if(callback) callback() }
    }, speed)
  }

  // Abrir regalo
  openGift.addEventListener('click', ()=>{
    content.classList.remove('hidden')
    document.querySelector('.hero').classList.add('hidden')
    // iniciar carta automáticamente
    typeEffect(typedCarta, cartaText, 28)
  })

  replayCarta.addEventListener('click', ()=> typeEffect(typedCarta, cartaText, 22))

  // Navegación entre secciones
  menuButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const target = btn.dataset.target
      panels.forEach(p=>p.classList.add('hidden'))
      document.getElementById(target).classList.remove('hidden')
      // si es carta, reproducir efecto
      if(target==='carta') typeEffect(typedCarta, cartaText, 18)
    })
  })

  // Galería modal
  galleryImgs.forEach(img=>{
    img.addEventListener('click', ()=>{
      modal.classList.remove('hidden')
      modalImg.src = img.src
    })
  })
  closeModal.addEventListener('click', ()=>{ modal.classList.add('hidden'); modalImg.src = '' })
  modal.addEventListener('click', e=>{ if(e.target===modal) { modal.classList.add('hidden'); modalImg.src = '' } })

  // Contador editable (almacenado en localStorage)
  function updateCounter(){
    const start = localStorage.getItem('startDate') || startDate.value
    if(!start) { timeTogether.textContent = '— días'; return }
    const s = new Date(start)
    const now = new Date()
    const diff = Math.floor((now-s)/(1000*60*60*24))
    timeTogether.textContent = `${diff} días`
  }
  // cargar fecha guardada
  if(localStorage.getItem('startDate')){
    startDate.value = localStorage.getItem('startDate')
  }
  updateCounter()
  saveDate.addEventListener('click', ()=>{
    if(startDate.value){ localStorage.setItem('startDate', startDate.value); updateCounter() }
  })
  resetDate.addEventListener('click', ()=>{ localStorage.removeItem('startDate'); startDate.value=''; updateCounter() })

  // guardar sueños
  dreamsText.addEventListener('change', ()=> localStorage.setItem('dreams', dreamsText.value))
  if(localStorage.getItem('dreams')) dreamsText.value = localStorage.getItem('dreams')

  // Sección secreta
  revealSecret.addEventListener('click', ()=>{
    document.getElementById('secret').classList.remove('hidden')
    typeEffect(typedSecret, secretText, 28)
    // hacer scroll suave
    document.getElementById('secret').scrollIntoView({behavior:'smooth'})
  })

  // Sugerencia: añadir vuestra canción colocando la URL en el src del audio
  // Ejemplo: document.getElementById('song').src = 'assets/mi_cancion.mp3'

  // toque final: pequeños corazones generados dinámicamente para más diversidad
  const heartsLayer = document.querySelector('.hearts')
  for(let i=0;i<14;i++){
    const h = document.createElement('div')
    h.className='heart'
    const size = Math.random()*18 + 8
    h.style.width = `${size}px`; h.style.height = `${size}px`
    h.style.left = `${Math.random()*100}%`
    h.style.top = `${80+Math.random()*20}%`
    h.style.background = `linear-gradient(45deg, rgba(255,107,154,0.95), rgba(255,180,200,0.95))`
    h.style.position = 'absolute'
    h.style.borderRadius = '50%'
    h.style.opacity = 0
    h.style.transform = `translateY(0) scale(${0.9+Math.random()*0.4})`
    h.style.animation = `floatUp ${10+Math.random()*12}s linear ${Math.random()*5}s infinite`
    heartsLayer.appendChild(h)
  }

  // accesibilidad: permitir navegación con teclado (tab) para modal
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ modal.classList.add('hidden') } })
})
