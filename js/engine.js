/* ============================================================
   SIN ROCHE: TU ELIGES, TU CONTROLAS - Motor del Juego v2
   4 Fases - Assets de interfaz integrados
   ============================================================ */
'use strict';

// ===================== RUTAS DE ASSETS =====================
const A = 'Assets/';
const ASSETS = {
  bg: {
    cuarto: A+'Escenarios/Cuarto.png',
    fiesta: A+'Escenarios/Fiesta.png',
    casaAfuera: A+'Escenarios/Casa afuera.png',
    estacionamiento: A+'Escenarios/Estacionamiento.png',
    interiorAuto: A+'Escenarios/Interior de Auto.png',
    noticiero: A+'Escenarios/Noticiero.jpeg',
    sala: A+'Escenarios/Sala.png',
    calle: A+'Escenarios/Calle.png',
    seleccion: A+'Escenarios/Seleccion de interfaz.jpeg'
  },
  chars: {
    avatar1: {
      reposo: A+'Personajes/Avatar 1/avatar 1 reposo.png',
      sentarse: A+'Personajes/Avatar 1/avatar 1 sentarse.png',
      caminar: A+'Personajes/Avatar 1/avatar 1 caminar.png',
      hablar: A+'Personajes/Avatar 1/avatar 1 hablar.png',
      pensar: A+'Personajes/Avatar 1/avatar 1 pensar.png',
      dudar: A+'Personajes/Avatar 1/avatar 1 dudar.png',
      aceptar: A+'Personajes/Avatar 1/avatar 1 aceptar.png',
      rechazar: A+'Personajes/Avatar 1/avatar 1 rechazar.png',
      beber: A+'Personajes/Avatar 1/avatar 1 beber.png',
      sostenerVaso: A+'Personajes/Avatar 1/avatar 1 sostener vaso.png',
      tomarAgua: A+'Personajes/Avatar 1/avatar 1 tomar agua.png',
      mareoLeve: A+'Personajes/Avatar 1/avatar 1 mareo leve.png',
      mareoIntenso: A+'Personajes/Avatar 1/avatar 1 mareo intenso.png',
      sorpresa: A+'Personajes/Avatar 1/avatar 1 sorpresa.png',
      miedo: A+'Personajes/Avatar 1/avatar 1 miedo.png',
      calmarse: A+'Personajes/Avatar 1/avatar 1 calmarse.png',
      llamar: A+'Personajes/Avatar 1/avatar 1 llamar por telefono.png',
      leerCelular: A+'Personajes/Avatar 1/avatar 1 leer celular.png',
      reflexionar: A+'Personajes/Avatar 1/avatar 1 reflexionar.png',
      sonreir: A+'Personajes/Avatar 1/avatar 1 sonreir.png',
      finalPositivo: A+'Personajes/Avatar 1/avatar 1 final positivo.png',
      saludo: A+'Personajes/Avatar 1/avatar 1 saludo.png'
    },
    avatar2: {
      reposo: A+'Personajes/Avatar 2/avatar 2 reposo.png',
      sentarse: A+'Personajes/Avatar 2/avatar 2 sentarse.png',
      caminar: A+'Personajes/Avatar 2/avatar 2 caminar.png',
      hablar: A+'Personajes/Avatar 2/avatar 2 hablar.png',
      pensar: A+'Personajes/Avatar 2/avatar 2 pensar.png',
      dudar: A+'Personajes/Avatar 2/avatar 2 dudar.png',
      aceptar: A+'Personajes/Avatar 2/avatar 2 aceptar.png',
      rechazar: A+'Personajes/Avatar 2/avatar 2 rechazar.png',
      beber: A+'Personajes/Avatar 2/avatar 2 beber.png',
      sostenerVaso: A+'Personajes/Avatar 2/avatar 2 sostener vaso.png',
      tomarAgua: A+'Personajes/Avatar 2/avatar 2 tomar agua.png',
      mareoLeve: A+'Personajes/Avatar 2/avatar 2 mareo leve.png',
      mareoIntenso: A+'Personajes/Avatar 2/avatar 2 mareo intenso.png',
      sorpresa: A+'Personajes/Avatar 2/avatar 2 sorpresa.png',
      miedo: A+'Personajes/Avatar 2/avatar 2 miedo.png',
      calmarse: A+'Personajes/Avatar 2/avatar 2 calmarse.png',
      llamar: A+'Personajes/Avatar 2/avatar 2 llamar por telefono.png',
      leerCelular: A+'Personajes/Avatar 2/avatar 2 leer celular.png',
      reflexionar: A+'Personajes/Avatar 2/avatar 2 reflexionar.png',
      sonreir: A+'Personajes/Avatar 2/avatar 2 sonreir.png',
      finalPositivo: A+'Personajes/Avatar 2/avatar 2 final positivo.png',
      saludo: A+'Personajes/Avatar 2/avatar 2 saludo.png'
    },
    avatar3: {
      reposo: A+'Personajes/Avatar 3/avatar 3 reposo.png',
      sentarse: A+'Personajes/Avatar 3/avatar 3 sentarse.png',
      caminar: A+'Personajes/Avatar 3/avatar 3 caminar.png',
      hablar: A+'Personajes/Avatar 3/avatar 3 hablar.png',
      pensar: A+'Personajes/Avatar 3/avatar 3 pensar.png',
      dudar: A+'Personajes/Avatar 3/avatar 3 dudar.png',
      aceptar: A+'Personajes/Avatar 3/avatar 3 aceptar.png',
      rechazar: A+'Personajes/Avatar 3/avatar 3 rechazar.png',
      beber: A+'Personajes/Avatar 3/avatar 3 beber.png',
      sostenerVaso: A+'Personajes/Avatar 3/avatar 3 sostener vaso.png',
      tomarAgua: A+'Personajes/Avatar 3/avatar 3 tomar agua.png',
      mareoLeve: A+'Personajes/Avatar 3/avatar 3 mareo leve.png',
      mareoIntenso: A+'Personajes/Avatar 3/avatar 3 mareo intenso.png',
      sorpresa: A+'Personajes/Avatar 3/avatar 3 sorpresa.png',
      miedo: A+'Personajes/Avatar 3/avatar 3 miedo.png',
      calmarse: A+'Personajes/Avatar 3/avatar 3 calmarse.png',
      llamar: A+'Personajes/Avatar 3/avatar 3 llamar por telefono.png',
      leerCelular: A+'Personajes/Avatar 3/avatar 3 leer celular.png',
      reflexionar: A+'Personajes/Avatar 3/avatar 3 reflexionar.png',
      sonreir: A+'Personajes/Avatar 3/avatar 3 sonreir.png',
      finalPositivo: A+'Personajes/Avatar 3/avatar 3 final positivo.png',
      saludo: A+'Personajes/Avatar 3/avatar 3 saludo.png'
    },
    jimena: {
      saludando: A+'Personajes/Amiga Jimena/Amiga Jimena saludando.png',
      hablando: A+'Personajes/Amiga Jimena/Amiga Jimena hablando.png',
      insistiendo: A+'Personajes/Amiga Jimena/Amiga Jimena insistiendo.png',
      ofreciendo: A+'Personajes/Amiga Jimena/Amiga Jimena ofreciendo una copa.png',
      preocupada: A+'Personajes/Amiga Jimena/Amiga Jimena preocupada.png',
      sonriendo: A+'Personajes/Amiga Jimena/Amiga Jimena sonriendo.png',
      sorprendida: A+'Personajes/Amiga Jimena/Amiga Jimena sorprendida.png',
      reposando: A+'Personajes/Amiga Jimena/Amiga Jimena reposando.png',
      viendoCelular: A+'Personajes/Amiga Jimena/Amiga Jimena viendo el celular.png',
      alejandose: A+'Personajes/Amiga Jimena/Amiga Jimena alejandose de la pelea.png',
      esperandoBus: A+'Personajes/Amiga Jimena/Amiga Jimena esperando el bus.png'
    },
    andres: {
      sosteniendo: A+'Personajes/Amigo Andres/Amigo Andres sosteniendo llaves.png',
      dejandoLlaves: A+'Personajes/Amigo Andres/Amigo Andres dejando caer llaves.png',
      caminandoInestable: A+'Personajes/Amigo Andres/Amigo Andres caminando inestable.png',
      hablando: A+'Personajes/Amigo Andres/Amigo Andres hablando.png',
      reposando: A+'Personajes/Amigo Andres/Amigo Andres reposando.png',
      sentadoCarro: A+'Personajes/Amigo Andres/Amigo Andres sentando en el carro.png',
      sentadoCarroDesorientado: A+'Personajes/Amigo Andres/Amigo Andres sentando en el carro desorientado.png'
    },
    madre: {
      preocupada: A+'Personajes/Madre/Madre preocupada.png',
      hablando: A+'Personajes/Madre/Madre hablando.png',
      escuchando: A+'Personajes/Madre/Madre escuchando.png',
      sonriendo: A+'Personajes/Madre/Madre sonriendo.png',
      reposando: A+'Personajes/Madre/Madre reposando.png',
      llamando: A+'Personajes/Madre/Madre llamando.png'
    },
    padre: {
      preocupado: A+'Personajes/Padre/Padre preocupado.png',
      hablando: A+'Personajes/Padre/Padre hablando.png',
      escuchando: A+'Personajes/Padre/Padre escuchando.png',
      sonriendo: A+'Personajes/Padre/Padre sonriendo.png',
      reposando: A+'Personajes/Padre/Padre reposando.png'
    }
  },
  obj: {
    celular: A+'Objetos/Celular.png',
    copa: A+'Objetos/Copa de trago.png',
    botellaAgua: A+'Objetos/Botella de agua.png',
    llaves: A+'Objetos/Llaves.png',
    auto: A+'Objetos/Auto.png',
    taxi: A+'Objetos/Taxi.png'
  },
  // UI generada por CSS puro - sin assets de interfaz
  sound: {
    musicMenu: A+'Sonido/Musica del menu.mp3',
    musicHabitacion: A+'Sonido/Musica tranquila de la habitacion.mp3',
    musicFiesta: A+'Sonido/Musica de la fiesta.mp3',
    musicReflexion: A+'Sonido/Musica de reflexion.mp3',
    musicFinalPositivo: A+'Sonido/Musica de final positivo.mp3',
    musicFinalRiesgo: A+'Sonido/Musica de final de riesgo.mp3',
    musicAvatar: A+'Sonido/Musica de seleccion de avatar.mp3',
    musicEstacionamiento: A+'Sonido/Musica de final de riesgo.mp3',
    musicAuto: A+'Sonido/Musica de final de riesgo.mp3',
    sfxClic: A+'Sonido/Sonido de clic de boton.mp3',
    sfxNotificacion: A+'Sonido/Sonido de notificacion del celular.mp3',
    sfxInsignia: A+'Sonido/Sonido de insignia desbloqueada.mp3',
    sfxXP: A+'Sonido/Sonido de obtencion de XP.mp3',
    sfxAlerta: A+'Sonido/Sonido de alerta.mp3',
    sfxConversacion: A+'Sonido/Sonido ambiental de conversacion.mp3',
    sfxAutoChoque: A+'Sonido/Sonido de auto chocando.mp3',
    sfxBocina: A+'Sonido/Sonido de bocina de auto.mp3',
    sfxDiscusion: A+'Sonido/Sonido de personas discutiendo.mp3',
    sfxArrow: A+'Sonido/Sonido de clic de boton.mp3',
    sfxAvatarConfirm: A+'Sonido/Sonido de insignia desbloqueada.mp3',
    sfxVibrar: A+'Sonido/Sonido de notificacion del celular.mp3',
    sfxMensaje: A+'Sonido/Sonido de notificacion del celular.mp3',
    sfxTransicion: A+'Sonido/Sonido de alerta.mp3',
    sfxFiesta: A+'Sonido/Sonido ambiental de conversacion.mp3',
    sfxLlaves: A+'Sonido/Sonido de clic de boton.mp3',
    sfxPuerta: A+'Sonido/Sonido de clic de boton.mp3',
    sfxMotor: A+'Sonido/Sonido de bocina de auto.mp3',
    sfxFreno: A+'Sonido/Sonido de auto chocando.mp3',
    sfxFundido: A+'Sonido/Sonido de alerta.mp3'
  }
};

// Botones generados por CSS puro - sin assets de interfaz

// ===================== INSIGNIAS =====================
const BADGES_DATA = [
  { id: 'decision_consciente', name: 'DECISION CONSCIENTE', icon: '\u{1F6E1}\uFE0F', xp: 20,
    desc: 'Decir no tambien puede ser una forma de cuidarte.' },
  { id: 'firme_decision', name: 'FIRME EN MI DECISION', icon: '\u{1F4AA}', xp: 25,
    desc: 'Mantener tus limites tambien es una forma de valentia.' },
  { id: 'regreso_seguro', name: 'REGRESO SEGURO', icon: '\u{1F3E0}', xp: 40,
    desc: 'Pedir ayuda o elegir transporte seguro puede salvar vidas.' },
  { id: 'aprendi_a_tiempo', name: 'APRENDI A TIEMPO', icon: '\u{1F4D6}', xp: 30,
    desc: 'Reconocer una decision de riesgo ayuda a tomar mejores decisiones despues.' },
  { id: 'me_cuide_bien', name: 'ME CUIDE Y DECIDI BIEN', icon: '\u2B50', xp: 50,
    desc: 'Mantener tus limites y elegir un regreso seguro protege tu bienestar.' }
];

// ===================== ESTADO DEL JUEGO =====================
let GS = {
  avatarSeleccionado: null,
  nombreJugadora: '',
  aceptoInvitacion: null,
  aceptoBebida: null,
  decisionAuto: null,
  finalAlcanzado: '',
  xpTotal: 0,
  insigniasDesbloqueadas: [],
  faseActual: 0,
  escenaActual: '',
  partidaId: null,
  inicioTimestamp: null
};

function resetGameState() {
  GS = {
    avatarSeleccionado: null,
    nombreJugadora: '',
    aceptoInvitacion: null,
    aceptoBebida: null,
    decisionAuto: null,
    finalAlcanzado: '',
    xpTotal: 0,
    insigniasDesbloqueadas: [],
    faseActual: 0,
    escenaActual: '',
    partidaId: null,
    inicioTimestamp: null
  };
  SaveMgr.clear();
}

// ===================== HELPERS DOM =====================
const $bg = () => document.getElementById('bg-layer');
const $ch = () => document.getElementById('char-layer');
const $ui = () => document.getElementById('ui-layer');
const $ov = () => document.getElementById('overlay-layer');
const $fx = () => document.getElementById('fx-layer');

function N(text) {
  return text.replace(/\{NOMBRE\}/g, GS.nombreJugadora || 'JUGADORA');
}

function avatarSprites() {
  const key = 'avatar' + (GS.avatarSeleccionado || 1);
  return ASSETS.chars[key];
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===================== MODULO UI =====================
const UI = {
  setBg(key) {
    const bg = $bg();
    bg.innerHTML = '';
    const img = document.createElement('img');
    img.src = ASSETS.bg[key] || key;
    img.onerror = function() {
      bg.innerHTML = '<div style="width:100%;height:100%;background:linear-gradient(180deg,#0a0015,#1a0a2e)"></div>';
    };
    bg.appendChild(img);
  },

  addChar(src, id, style) {
    const ch = $ch();
    const img = document.createElement('img');
    img.src = src;
    img.className = 'char-sprite';
    img.id = 'char-' + id;
    img.style.left = style.left || '50%';
    img.style.height = style.height || '21%';
    img.style.bottom = style.bottom || '8%';
    if (style.zIndex) img.style.zIndex = style.zIndex;
    img.onerror = function() { this.style.display = 'none'; };
    ch.appendChild(img);
  },

  updateChar(id, src) {
    const el = document.getElementById('char-' + id);
    if (el) el.src = src;
  },

  removeChar(id) {
    const el = document.getElementById('char-' + id);
    if (el) el.remove();
  },

  clearChars() {
    $ch().innerHTML = '';
  },

  clearAll() {
    $ui().innerHTML = '';
  },

  clearDialogs() {
    $ui().querySelectorAll('.dialog-box,.thought-box,.phone-screen,.decision-panel,.alert-panel,.badge-popup,.btn-container').forEach(el => el.remove());
  },

  // Dialogo con efecto maquina de escribir
  showDialog(speaker, text, onDone) {
    const ui = $ui();
    ui.querySelectorAll('.dialog-box,.thought-box').forEach(el => el.remove());

    const box = document.createElement('div');
    box.className = 'dialog-box';

    const nameEl = document.createElement('div');
    nameEl.className = 'dialog-name';
    nameEl.textContent = speaker;
    box.appendChild(nameEl);

    const textEl = document.createElement('div');
    textEl.className = 'dialog-text';
    box.appendChild(textEl);
    ui.appendChild(box);

    let i = 0, done = false, interval = null;
    function complete() {
      if (!done) { done = true; if (interval) clearInterval(interval); textEl.textContent = text; box.classList.add('done'); }
    }
    interval = setInterval(() => {
      if (i < text.length) { textEl.textContent += text.charAt(i); i++; }
      else { clearInterval(interval); done = true; box.classList.add('done'); }
    }, 28);

    box.onclick = function() {
      AudioMgr.playSFX('sfxClic');
      if (!done) { complete(); }
      else { box.remove(); if (onDone) onDone(); }
    };
  },

  // Pensamiento (nube encima del personaje)
  showThought(text, onDone, charId) {
    const ui = $ui();
    ui.querySelectorAll('.dialog-box,.thought-box').forEach(el => el.remove());

    const box = document.createElement('div');
    box.className = 'thought-box';
    const textEl = document.createElement('div');
    textEl.className = 'thought-text';
    box.appendChild(textEl);
    const tail = document.createElement('span');
    tail.className = 'thought-tail';
    box.appendChild(tail);

    // Medir con el texto completo para que la nube no cambie de tamano al escribir
    textEl.textContent = text;
    ui.appendChild(box);
    textEl.style.minHeight = textEl.offsetHeight + 'px';
    UI.placeThought(box, charId || 'player');
    textEl.textContent = '';

    let i = 0, done = false, interval = null;
    interval = setInterval(() => {
      if (i < text.length) { textEl.textContent += text.charAt(i); i++; }
      else { clearInterval(interval); done = true; }
    }, 28);

    box.onclick = function() {
      AudioMgr.playSFX('sfxClic');
      if (!done) { done = true; clearInterval(interval); textEl.textContent = text; }
      else { box.remove(); if (onDone) onDone(); }
    };
  },

  // Ubica la nube sobre la cabeza del personaje, sin salirse de la pantalla
  placeThought(box, charId) {
    const sprite = document.getElementById('char-' + charId);
    if (!sprite || sprite.style.display === 'none') { box.classList.add('no-anchor'); return; }

    const ui = $ui();
    const gw = ui.clientWidth, gh = ui.clientHeight;
    const bw = box.offsetWidth, bh = box.offsetHeight;
    const charX = parseFloat(sprite.style.left);
    const headTop = parseFloat(sprite.style.bottom) + parseFloat(sprite.style.height);

    // Correr la nube hacia dentro si se sale por los lados
    const half = bw / 2 / gw * 100, margin = 2;
    const center = Math.min(Math.max(charX, half + margin), 100 - half - margin);
    // Limitar por arriba
    const bottom = Math.min(headTop + 6, 100 - bh / gh * 100 - 4);

    box.style.left = center + '%';
    box.style.bottom = bottom + '%';

    // La cola sigue apuntando al personaje aunque la nube se haya corrido
    const tailX = Math.min(Math.max(50 + (charX - center) / 100 * gw / bw * 100, 10), 90);
    box.querySelector('.thought-tail').style.left = tailX + '%';
    box.style.transformOrigin = tailX + '% 100%';
  },

  // Pantalla del celular
  showPhone(contactName, messages, onDone) {
    const ui = $ui();
    ui.querySelectorAll('.phone-screen,.dialog-box,.thought-box,.btn-container').forEach(el => el.remove());

    const phone = document.createElement('div');
    phone.className = 'phone-screen';
    phone.innerHTML = '<div class="phone-header">' + contactName + '</div><div class="phone-msgs" id="phone-msgs"></div>';
    ui.appendChild(phone);

    const msgsDiv = phone.querySelector('#phone-msgs');
    let idx = 0;
    function showNext() {
      if (idx >= messages.length) {
        // Boton CONTINUAR fuera del celular, abajo de la pantalla
        const bc = document.createElement('div');
        bc.className = 'btn-container';
        bc.style.bottom = '3%';
        bc.appendChild(UI.createBtn('CONTINUAR', () => { phone.remove(); bc.remove(); if (onDone) onDone(); }));
        ui.appendChild(bc);
        return;
      }
      const msg = messages[idx];
      const div = document.createElement('div');
      div.className = 'phone-msg ' + (msg.sent ? 'sent' : 'received');
      div.textContent = msg.text;
      msgsDiv.appendChild(div);
      msgsDiv.scrollTop = msgsDiv.scrollHeight;
      AudioMgr.playSFX('sfxNotificacion');
      idx++;
      setTimeout(showNext, 600);
    }
    showNext();
  },

  // Panel de decision
  showDecision(question, options) {
    const ui = $ui();
    ui.innerHTML = '';

    const panel = document.createElement('div');
    panel.className = 'decision-panel';

    const q = document.createElement('div');
    q.className = 'decision-question';
    q.textContent = question;
    panel.appendChild(q);

    const btns = document.createElement('div');
    btns.className = 'decision-btns';
    options.forEach(opt => {
      btns.appendChild(UI.createBtn(opt.text, opt.action));
    });
    panel.appendChild(btns);
    ui.appendChild(panel);
  },

  // Alerta educativa
  showAlert(title, message, btnText, onDone) {
    const ui = $ui();
    ui.querySelectorAll('.alert-panel,.dialog-box,.thought-box,.btn-container').forEach(el => el.remove());

    const panel = document.createElement('div');
    panel.className = 'alert-panel';
    panel.innerHTML = '<div class="alert-icon">\u26A0\uFE0F</div><div class="alert-title">' + title + '</div><div class="alert-text">' + message + '</div>';

    const bc = document.createElement('div');
    bc.style.textAlign = 'center';
    bc.appendChild(UI.createBtn(btnText || 'CONTINUAR', () => { panel.remove(); if (onDone) onDone(); }));
    panel.appendChild(bc);
    ui.appendChild(panel);

    AudioMgr.playSFX('sfxAlerta');
  },

  // Insignia
  showBadge(badgeId, onDone) {
    const badge = BADGES_DATA.find(b => b.id === badgeId);
    if (!badge) { if (onDone) onDone(); return; }

    if (!GS.insigniasDesbloqueadas.includes(badgeId)) {
      GS.insigniasDesbloqueadas.push(badgeId);
      GS.xpTotal += badge.xp;
      SaveMgr.autoSave();
    }

    const ui = $ui();
    ui.querySelectorAll('.badge-popup,.dialog-box,.thought-box,.btn-container,.alert-panel').forEach(el => el.remove());

    const popup = document.createElement('div');
    popup.className = 'badge-popup';
    popup.innerHTML =
      '<div class="badge-title">INSIGNIA DESBLOQUEADA</div>' +
      '<div class="badge-icon-circle">' + badge.icon + '</div>' +
      '<div class="badge-name">' + badge.name + '</div>' +
      '<div class="badge-xp">+' + badge.xp + ' XP</div>' +
      '<div class="badge-desc">' + badge.desc + '</div>';

    const bc = document.createElement('div');
    bc.style.cssText = 'text-align:center;margin-top:5%';
    bc.appendChild(UI.createBtn('CONTINUAR', () => { popup.remove(); if (onDone) onDone(); }));
    popup.appendChild(bc);
    ui.appendChild(popup);

    AudioMgr.playSFX('sfxInsignia');
    FX.showXPFloat(badge.xp);
  },

  // Crear boton CSS puro (sin assets de interfaz)
  createBtn(text, action) {
    const btn = document.createElement('div');
    btn.className = 'game-btn';
    btn.textContent = text;
    btn.onclick = function(e) {
      e.stopPropagation();
      AudioMgr.playSFX('sfxClic');
      if (action) action();
    };
    btn.onmouseenter = () => Input.select(btn);
    return btn;
  },

  // Agregar grupo de botones
  addButtons(buttons) {
    const ui = $ui();
    ui.querySelectorAll('.btn-container').forEach(el => el.remove());
    const container = document.createElement('div');
    container.className = 'btn-container';
    buttons.forEach(b => {
      container.appendChild(UI.createBtn(b.text, b.action));
    });
    ui.appendChild(container);
  },

  // Boton de pausa (CSS puro - sin asset)
  showPauseBtn() {
    const game = document.getElementById('game');
    if (game.querySelector('.pause-btn')) return;
    const btn = document.createElement('div');
    btn.className = 'pause-btn';
    btn.innerHTML = '<span class="pause-bar"></span><span class="pause-bar"></span>';
    btn.onclick = () => { AudioMgr.playSFX('sfxClic'); PauseMenu.show(); };
    game.appendChild(btn);
  },

  hidePauseBtn() {
    const btn = document.querySelector('.pause-btn');
    if (btn) btn.remove();
  },

  // XP
  grantXP(amount) {
    GS.xpTotal += amount;
    FX.showXPFloat(amount);
    SaveMgr.autoSave();
  }
};

// ===================== MODULO FX =====================
const FX = {
  // Fundido
  fade(type, duration) {
    duration = duration || 1000;
    return new Promise(resolve => {
      const ov = $ov();
      if (type === 'in') {
        let div = ov.querySelector('.fade-overlay');
        if (!div) {
          div = document.createElement('div');
          div.className = 'fade-overlay';
          div.style.opacity = '1';
          ov.appendChild(div);
        }
        requestAnimationFrame(() => {
          div.style.transitionDuration = duration + 'ms';
          div.style.opacity = '0';
        });
        setTimeout(() => { div.remove(); resolve(); }, duration + 50);
      } else {
        ov.querySelectorAll('.fade-overlay').forEach(el => el.remove());
        const div = document.createElement('div');
        div.className = 'fade-overlay';
        div.style.opacity = '0';
        ov.appendChild(div);
        requestAnimationFrame(() => {
          div.style.transitionDuration = duration + 'ms';
          div.style.opacity = '1';
        });
        setTimeout(() => { resolve(); }, duration + 50);
      }
    });
  },

  clearFade() {
    $ov().querySelectorAll('.fade-overlay').forEach(el => el.remove());
  },

  async fadeThrough(fn, duration) {
    duration = duration || 800;
    await this.fade('out', duration);
    await fn();
    await this.fade('in', duration);
  },

  // XP flotante
  showXPFloat(amount) {
    const fx = $fx();
    const div = document.createElement('div');
    div.className = 'xp-float';
    div.textContent = '+' + amount + ' XP';
    fx.appendChild(div);
    AudioMgr.playSFX('sfxXP');
    setTimeout(() => div.remove(), 1600);
  },

  // Estrellas
  createStars(container, count) {
    for (let i = 0; i < (count || 25); i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 3 + 1;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 2 + 's';
      container.appendChild(star);
    }
  },

  // Vibracion del celular
  vibratePhone(element) {
    if (!element) return;
    element.style.animation = 'vibrate 0.15s linear 6';
    setTimeout(() => { element.style.animation = ''; }, 1000);
  },

  // Sacudir pantalla
  shakeCamera(intensity, duration) {
    const game = document.getElementById('game');
    game.style.animation = 'shake 0.15s linear ' + Math.ceil((duration || 400) / 150);
    setTimeout(() => { game.style.animation = ''; }, (duration || 400) + 50);
  },

  // Desenfoque
  setBlur(level) {
    const ch = $ch();
    const bg = $bg();
    const val = 'blur(' + (level || 0) + 'px)';
    ch.style.filter = val;
    bg.style.filter = val;
  },

  // Balanceo
  _swayFrame: null,
  startSway(intensity) {
    const game = document.getElementById('game');
    let t = 0;
    const step = () => {
      t += 0.03;
      const x = Math.sin(t) * (intensity || 1) * 3;
      game.style.transform = 'translateX(' + x + 'px)';
      FX._swayFrame = requestAnimationFrame(step);
    };
    if (FX._swayFrame) cancelAnimationFrame(FX._swayFrame);
    step();
  },

  stopSway() {
    if (FX._swayFrame) { cancelAnimationFrame(FX._swayFrame); FX._swayFrame = null; }
    document.getElementById('game').style.transform = '';
  },

  // Destello blanco
  flashWhite(duration) {
    return new Promise(resolve => {
      const ov = $ov();
      const div = document.createElement('div');
      div.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:#fff;opacity:0.8;transition:opacity '+(duration||300)+'ms ease;pointer-events:none;z-index:98';
      ov.appendChild(div);
      setTimeout(() => { div.style.opacity = '0'; setTimeout(() => { div.remove(); resolve(); }, (duration||300)); }, 100);
    });
  },

  // Limpiar filtros
  resetFilters() {
    $ch().style.filter = '';
    $bg().style.filter = '';
    FX.stopSway();
  },

  // Particulas de insignia
  spawnParticles(x, y, count) {
    const fx = $fx();
    for (let i = 0; i < (count || 12); i++) {
      const p = document.createElement('div');
      const angle = (Math.PI * 2 * i) / (count || 12);
      const dist = 40 + Math.random() * 60;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      p.style.cssText = 'position:absolute;width:4px;height:4px;background:#ffd700;border-radius:50%;left:50%;top:45%;pointer-events:none;transition:all 0.8s ease;opacity:1;box-shadow:0 0 6px #ffd700';
      fx.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        p.style.opacity = '0';
      });
      setTimeout(() => p.remove(), 900);
    }
  }
};

// ===================== MODULO AUDIO =====================
const AudioMgr = {
  _music: null,
  _musicVol: 0.4,
  _sfxVol: 0.6,
  _audioCache: {},

  _getAudio(key) {
    const path = ASSETS.sound[key];
    if (!path) return null;
    if (!this._audioCache[key]) {
      this._audioCache[key] = new Audio(path);
    }
    return this._audioCache[key];
  },

  playMusic(key) {
    this.stopMusic();
    const audio = this._getAudio(key);
    if (!audio) return;
    audio.loop = true;
    audio.volume = this._musicVol;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    this._music = audio;
  },

  stopMusic() {
    if (this._music) {
      this._music.pause();
      this._music.currentTime = 0;
      this._music = null;
    }
  },

  playSFX(key) {
    const path = ASSETS.sound[key];
    if (!path) return;
    const sfx = new Audio(path);
    sfx.volume = this._sfxVol;
    sfx.play().catch(() => {});
  },

  setMusicVolume(v) {
    this._musicVol = v;
    if (this._music) this._music.volume = v;
    try { localStorage.setItem('sinroche_musicVol', v); } catch(e) {}
  },

  setSFXVolume(v) {
    this._sfxVol = v;
    try { localStorage.setItem('sinroche_sfxVol', v); } catch(e) {}
  },

  loadVolumeSettings() {
    try {
      const mv = localStorage.getItem('sinroche_musicVol');
      const sv = localStorage.getItem('sinroche_sfxVol');
      if (mv !== null) this._musicVol = parseFloat(mv);
      if (sv !== null) this._sfxVol = parseFloat(sv);
    } catch(e) {}
  }
};

// ===================== MODULO GUARDADO =====================
const SaveMgr = {
  KEY: 'sinroche_save_v2',

  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(GS)); } catch(e) {}
  },

  load() {
    try {
      const data = localStorage.getItem(this.KEY);
      if (data) { Object.assign(GS, JSON.parse(data)); return true; }
    } catch(e) {}
    return false;
  },

  hasSave() {
    try { return !!localStorage.getItem(this.KEY); } catch(e) { return false; }
  },

  autoSave() { this.save(); },

  clear() {
    try { localStorage.removeItem(this.KEY); } catch(e) {}
  }
};

// ===================== MODULO TELEMETRIA =====================
// Envia los datos de cada partida a Google Sheets (via Apps Script).
// Pega aqui la URL de tu implementacion de Apps Script (termina en /exec).
const Telemetry = {
  URL: 'https://script.google.com/macros/s/AKfycbywx9J2MeaHyStaQZg4E1L9znykJTFcQaQxH49yY4SwnnOUK_PjpirRIKjZ90hKaEZTCg/exec',

  // Se llama al iniciar la historia. Genera un ID unico de partida
  // y registra la hora de inicio (solo la primera vez).
  startSession() {
    if (!GS.partidaId) {
      GS.partidaId = 'P-' + Date.now().toString(36).toUpperCase() + '-' +
                     Math.random().toString(36).slice(2, 6).toUpperCase();
      GS.inicioTimestamp = Date.now();
      SaveMgr.autoSave();
    }
  },

  _siNo(v) {
    if (v === null || v === undefined) return '';
    return v ? 'SI' : 'NO';
  },

  // Se llama al llegar a un final. Envia una fila a la hoja de calculo.
  send() {
    if (!this.URL || this.URL.indexOf('http') !== 0) return;

    const dur = GS.inicioTimestamp
      ? Math.round((Date.now() - GS.inicioTimestamp) / 1000)
      : '';

    const insignias = GS.insigniasDesbloqueadas.map(id => {
      const b = BADGES_DATA.find(x => x.id === id);
      return b ? b.name : id;
    }).join(' | ');

    const payload = {
      partidaId: GS.partidaId || '',
      nombre: GS.nombreJugadora || '',
      avatar: GS.avatarSeleccionado || '',
      duracionSegundos: dur,
      xp: GS.xpTotal,
      insignias: insignias,
      aceptoInvitacion: this._siNo(GS.aceptoInvitacion),
      aceptoBebida: this._siNo(GS.aceptoBebida),
      decisionAuto: GS.decisionAuto || '',
      final: GS.finalAlcanzado || ''
    };

    fetch(this.URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }
};

// ===================== MENU DE PAUSA =====================
const PauseMenu = {
  _active: false,

  show() {
    if (this._active) return;
    this._active = true;
    if (AudioMgr._music) AudioMgr._music.volume = AudioMgr._musicVol * 0.3;

    const game = document.getElementById('game');
    const overlay = document.createElement('div');
    overlay.className = 'pause-overlay';
    overlay.id = 'pause-overlay';

    const panel = document.createElement('div');
    panel.className = 'pause-panel';
    panel.innerHTML = '<div class="pause-title">PAUSA</div>';

    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:20px;';

    btns.appendChild(UI.createBtn('CONTINUAR', () => PauseMenu.hide()));
    btns.appendChild(UI.createBtn('CONFIGURACION', () => PauseMenu.showConfig()));
    btns.appendChild(UI.createBtn('REINICIAR FASE', () => PauseMenu.restartPhase()));
    btns.appendChild(UI.createBtn('MENU PRINCIPAL', () => PauseMenu.confirmExit()));

    panel.appendChild(btns);
    overlay.appendChild(panel);
    game.appendChild(overlay);
  },

  hide() {
    this._active = false;
    if (AudioMgr._music) AudioMgr._music.volume = AudioMgr._musicVol;
    const overlay = document.getElementById('pause-overlay');
    if (overlay) overlay.remove();
    const config = document.getElementById('config-overlay');
    if (config) config.remove();
    const confirmEl = document.getElementById('confirm-exit');
    if (confirmEl) confirmEl.remove();
  },

  showConfig() {
    const game = document.getElementById('game');
    const existing = document.getElementById('config-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.id = 'config-overlay';
    overlay.style.zIndex = '36';

    const panel = document.createElement('div');
    panel.className = 'config-panel';
    panel.innerHTML =
      '<div class="pause-title" style="font-size:clamp(9px,1.1vw,16px)">CONFIGURACION</div>' +
      '<div class="config-label">MUSICA</div>' +
      '<input type="range" class="config-slider" id="music-vol" min="0" max="100" value="' + (AudioMgr._musicVol * 100) + '">' +
      '<div class="config-label">EFECTOS</div>' +
      '<input type="range" class="config-slider" id="sfx-vol" min="0" max="100" value="' + (AudioMgr._sfxVol * 100) + '">';

    const bc = document.createElement('div');
    bc.style.cssText = 'margin-top:5%;text-align:center';
    bc.appendChild(UI.createBtn('VOLVER', () => overlay.remove()));
    panel.appendChild(bc);
    overlay.appendChild(panel);
    game.appendChild(overlay);

    panel.querySelector('#music-vol').oninput = function() { AudioMgr.setMusicVolume(this.value / 100); };
    panel.querySelector('#sfx-vol').oninput = function() { AudioMgr.setSFXVolume(this.value / 100); };
  },

  confirmExit() {
    const game = document.getElementById('game');
    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.id = 'confirm-exit';

    const panel = document.createElement('div');
    panel.className = 'confirm-panel';
    panel.innerHTML = '<div class="confirm-text">SEGURO QUE DESEAS SALIR AL MENU PRINCIPAL?</div>';

    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:16px;justify-content:center;flex-wrap:wrap';
    btns.appendChild(UI.createBtn('SI, SALIR', () => {
      PauseMenu.hide();
      FX.resetFilters();
      clearAllLayers();
      showMainMenu();
    }));
    btns.appendChild(UI.createBtn('CANCELAR', () => overlay.remove()));
    panel.appendChild(btns);
    overlay.appendChild(panel);
    game.appendChild(overlay);
  },

  restartPhase() {
    PauseMenu.hide();
    FX.resetFilters();
    clearAllLayers();
    const phaseMap = {
      1: () => showInterlude(1, 'FASE 1', 'LA INVITACION', 'cuarto', startPhase1),
      2: () => showInterlude(2, 'FASE 2', 'LA PRESION DEL GRUPO', 'fiesta', startPhase2),
      3: () => showInterlude(3, 'FASE 3', 'LA DECISION DE REGRESAR', 'estacionamiento', startPhase3),
      4: () => showInterlude(4, 'FASE 4', 'REGRESO A CASA', 'sala', startPhase4)
    };
    const fn = phaseMap[GS.faseActual];
    if (fn) fn(); else showMainMenu();
  }
};

// ===================== MODULO TECLADO =====================
// Enter / Espacio / Flecha derecha: avanzar dialogo o activar boton
// Flechas / WASD: mover la seleccion entre botones
// Escape: pausa
const Input = {
  // Capa que esta encima y recibe las teclas
  _scope() {
    return document.getElementById('confirm-exit') ||
           document.getElementById('config-overlay') ||
           document.getElementById('pause-overlay') ||
           $ui();
  },

  _items(scope) {
    return Array.from(scope.querySelectorAll('.game-btn,.config-slider'))
      .filter(el => !el.classList.contains('disabled') && el.offsetParent !== null);
  },

  select(el) {
    document.querySelectorAll('.selected').forEach(s => s.classList.remove('selected'));
    if (el) el.classList.add('selected');
  },

  _escape() {
    const confirmEl = document.getElementById('confirm-exit');
    if (confirmEl) { confirmEl.remove(); return true; }
    const config = document.getElementById('config-overlay');
    if (config) { config.remove(); return true; }
    if (PauseMenu._active) { PauseMenu.hide(); return true; }
    if (document.querySelector('.pause-btn')) { AudioMgr.playSFX('sfxClic'); PauseMenu.show(); return true; }
    return false;
  },

  handle(key) {
    if (key === 'Escape') return Input._escape();

    const scope = Input._scope();
    const isNext = key === 'Enter' || key === ' ' || key === 'ArrowRight';

    // Dialogo o pensamiento en pantalla: solo se puede avanzar
    if (scope === $ui()) {
      const talk = scope.querySelector('.dialog-box,.thought-box');
      if (talk) {
        if (isNext) { talk.click(); return true; }
        return false;
      }
    }

    const k = key.length === 1 ? key.toLowerCase() : key;
    const isLeft = k === 'ArrowLeft' || k === 'a';
    const isRight = k === 'ArrowRight' || k === 'd';

    // Seleccion de avatar
    if (isLeft || isRight) {
      const arrow = scope.querySelector(isLeft ? '.arrow-btn.left' : '.arrow-btn.right');
      if (arrow) { arrow.click(); return true; }
    }

    const items = Input._items(scope);
    if (!items.length) return false;
    const sel = items.find(el => el.classList.contains('selected'));

    // Volumen en configuracion
    if (sel && sel.classList.contains('config-slider') && (isLeft || isRight)) {
      sel.value = Math.max(0, Math.min(100, +sel.value + (isRight ? 10 : -10)));
      sel.dispatchEvent(new Event('input'));
      return true;
    }

    if (k === 'Enter' || k === ' ') {
      if (sel) { if (sel.classList.contains('game-btn')) sel.click(); return true; }
      const btns = items.filter(el => el.classList.contains('game-btn'));
      // Con un solo boton se activa directo; con varios, el primer Enter solo selecciona
      if (btns.length === 1) btns[0].click();
      else Input.select(items[0]);
      return true;
    }

    const isUp = k === 'ArrowUp' || k === 'w' || isLeft;
    const isDown = k === 'ArrowDown' || k === 's' || isRight;
    if (isUp || isDown) {
      if (!sel) { Input.select(items[isUp ? items.length - 1 : 0]); }
      else {
        const idx = (items.indexOf(sel) + (isUp ? -1 : 1) + items.length) % items.length;
        Input.select(items[idx]);
      }
      AudioMgr.playSFX('sfxArrow');
      return true;
    }
    return false;
  },

  onKey(e) {
    if (e.repeat) return;
    const t = e.target;
    if (t && t.tagName === 'INPUT') {
      if (t.type !== 'range') return;
      // El slider enfocado maneja sus propias flechas izquierda/derecha
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') return;
      t.blur();
    }
    if (Input.handle(e.key)) e.preventDefault();
  }
};

// ===================== LIMPIEZA GLOBAL =====================
function clearAllLayers() {
  UI.clearAll();
  UI.hidePauseBtn();
  const ov = $ov();
  const fadeEl = ov.querySelector('.fade-overlay');
  ov.innerHTML = '';
  if (fadeEl) ov.appendChild(fadeEl);
  $fx().innerHTML = '';
  $ch().innerHTML = '';
}

// ===================== INICIALIZACION =====================
document.addEventListener('DOMContentLoaded', () => {
  AudioMgr.loadVolumeSettings();
  document.addEventListener('keydown', Input.onKey);
  if (typeof showLoadingScreen === 'function') {
    showLoadingScreen();
  }
});
