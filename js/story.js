/* ============================================================
   SIN ROCHE - HISTORIA COMPLETA - 4 FASES
   Guion exacto: Invitacion, Presion, Decision de Regresar, Regreso
   ============================================================ */
'use strict';

// ===================== PANTALLA DE CARGA =====================
function showLoadingScreen() {
  clearAllLayers();
  AudioMgr.stopMusic();

  const ui = $ui();
  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 40%,#1a0a2e,#050010)"></div>';
  FX.createStars(bg, 30);

  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;';

  container.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(18px,3vw,42px);text-shadow:0 0 20px rgba(255,215,0,0.5);animation:neonPulse 2s infinite;margin-bottom:2%">SIN ROCHE</div>' +
    '<div style="color:#e84393;font-size:clamp(8px,1.1vw,16px);margin-bottom:5%;text-shadow:0 0 10px rgba(232,67,147,0.4);letter-spacing:2px">TU ELIGES, TU CONTROLAS</div>' +
    '<div class="loading-bar"><div class="loading-fill" id="load-fill"></div></div>' +
    '<div style="color:#aaa;font-size:clamp(6px,0.6vw,9px);margin-top:1%" id="load-pct">0%</div>';

  ui.appendChild(container);

  let progress = 0;
  const fill = container.querySelector('#load-fill');
  const pct = container.querySelector('#load-pct');

  const interval = setInterval(() => {
    progress += Math.random() * 8 + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      pct.textContent = '100%';
      setTimeout(() => {
        const bc = document.createElement('div');
        bc.style.cssText = 'text-align:center;margin-top:3%';
        bc.appendChild(UI.createBtn('CONTINUAR', showMainMenu));
        container.appendChild(bc);
      }, 400);
    } else {
      fill.style.width = progress + '%';
      pct.textContent = Math.floor(progress) + '%';
    }
  }, 120);
}

// ===================== MENU PRINCIPAL =====================
function showMainMenu() {
  clearAllLayers();
  FX.resetFilters();
  FX.clearFade();

  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';
  FX.createStars(bg, 30);

  AudioMgr.playMusic('musicMenu');

  const ui = $ui();
  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;';

  container.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(14px,2.2vw,34px);text-shadow:0 0 20px rgba(255,215,0,0.5);animation:neonPulse 2s infinite;margin-bottom:1%;text-align:center">SIN ROCHE</div>' +
    '<div style="color:#e84393;font-size:clamp(7px,0.9vw,13px);margin-bottom:5%;text-shadow:0 0 10px rgba(232,67,147,0.4);letter-spacing:1px;text-align:center">TU ELIGES, TU CONTROLAS</div>';

  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:22px;';

  btns.appendChild(UI.createBtn('NUEVA PARTIDA', () => { resetGameState(); showAvatarSelection(); }));

  const contBtn = UI.createBtn('CONTINUAR PARTIDA', loadGame);
  if (!SaveMgr.hasSave()) contBtn.classList.add('disabled');
  btns.appendChild(contBtn);

  btns.appendChild(UI.createBtn('INSIGNIAS', () => showBadgeGallery(showMainMenu)));
  btns.appendChild(UI.createBtn('OPCIONES', () => PauseMenu.showConfig()));
  btns.appendChild(UI.createBtn('CREDITOS', showCredits));

  container.appendChild(btns);
  ui.appendChild(container);
}

function showCredits() {
  clearAllLayers();
  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';
  FX.createStars(bg, 20);

  const ui = $ui();
  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:5%';
  container.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(12px,1.6vw,24px);margin-bottom:4%">CREDITOS</div>' +
    '<div style="color:#fff;font-size:clamp(7px,0.85vw,12px);line-height:2.2;margin-bottom:5%">' +
    'SIN ROCHE: TU ELIGES, TU CONTROLAS<br><br>' +
    'Videojuego educativo narrativo<br>' +
    'Desarrollado como proyecto de tesis<br><br>' +
    '2026</div>';

  const bc = document.createElement('div');
  bc.appendChild(UI.createBtn('VOLVER', showMainMenu));
  container.appendChild(bc);
  ui.appendChild(container);
}

// ===================== SELECCION DE AVATAR =====================
function showAvatarSelection() {
  clearAllLayers();
  UI.setBg('seleccion');
  AudioMgr.playMusic('musicAvatar');

  let currentAvatar = 1;
  let saludoTimer = null;
  const ui = $ui();

  function render() {
    ui.innerHTML = '';
    $ch().innerHTML = '';
    if (saludoTimer) { clearTimeout(saludoTimer); saludoTimer = null; }

    const info = document.createElement('div');
    info.style.cssText = 'position:absolute;top:8%;left:50%;transform:translateX(-50%);color:#ffd700;font-size:clamp(8px,1vw,14px);text-shadow:0 0 8px rgba(255,215,0,0.4);text-align:center';
    info.textContent = 'AVATAR ' + currentAvatar + ' DE 3';
    ui.appendChild(info);

    const avatarKey = 'avatar' + currentAvatar;
    // Mostrar saludo primero, luego reposo despues de 1.5s
    UI.addChar(ASSETS.chars[avatarKey].saludo, 'preview', { left: '50%', height: '48%', bottom: '27%' });
    saludoTimer = setTimeout(() => {
      UI.updateChar('preview', ASSETS.chars[avatarKey].reposo);
    }, 1500);

    // Flechas CSS
    const leftArr = document.createElement('div');
    leftArr.className = 'arrow-btn left';
    leftArr.textContent = '\u25C4';
    leftArr.onclick = () => { currentAvatar = currentAvatar <= 1 ? 3 : currentAvatar - 1; render(); AudioMgr.playSFX('sfxArrow'); };
    ui.appendChild(leftArr);

    const rightArr = document.createElement('div');
    rightArr.className = 'arrow-btn right';
    rightArr.textContent = '\u25BA';
    rightArr.onclick = () => { currentAvatar = currentAvatar >= 3 ? 1 : currentAvatar + 1; render(); AudioMgr.playSFX('sfxArrow'); };
    ui.appendChild(rightArr);

    const btns = document.createElement('div');
    btns.className = 'btn-container';
    btns.appendChild(UI.createBtn('ELEGIR AVATAR', () => {
      GS.avatarSeleccionado = currentAvatar;
      SaveMgr.autoSave();
      if (saludoTimer) { clearTimeout(saludoTimer); saludoTimer = null; }
      // Animacion de saludo al confirmar, luego avanzar
      UI.updateChar('preview', ASSETS.chars[avatarKey].saludo);
      AudioMgr.playSFX('sfxAvatarConfirm');
      setTimeout(() => { showNameInput(); }, 1200);
    }));
    btns.appendChild(UI.createBtn('VOLVER', showMainMenu));
    ui.appendChild(btns);
  }
  render();
}

// ===================== INGRESO DE NOMBRE =====================
function showNameInput() {
  clearAllLayers();
  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';

  // Avatar grande al lado izquierdo
  UI.addChar(avatarSprites().reposo, 'avatar', { left: '25%', height: '50%', bottom: '25%' });

  const ui = $ui();
  // Formulario al lado derecho
  const container = document.createElement('div');
  container.style.cssText = 'position:absolute;top:0;right:0;width:60%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5%';

  container.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(7px,0.85vw,12px);text-align:center;margin-bottom:4%;line-height:1.6;max-width:90%">ESCRIBE EL NOMBRE O APODO QUE QUIERES USAR DURANTE EL JUEGO</div>' +
    '<input type="text" class="name-input-field" id="name-input" placeholder="ESCRIBE TU NOMBRE" maxlength="15">' +
    '<div class="name-error" id="name-error"></div>';

  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;gap:18px;margin-top:4%;flex-wrap:wrap;justify-content:center';
  btns.appendChild(UI.createBtn('VOLVER', showAvatarSelection));
  const continueBtn = UI.createBtn('CONTINUAR', () => {
    const input = document.getElementById('name-input');
    const name = (input.value || '').trim().toUpperCase();
    if (name.length < 2) {
      document.getElementById('name-error').textContent = 'ESCRIBE UN NOMBRE O APODO PARA CONTINUAR.';
      return;
    }
    GS.nombreJugadora = name;
    SaveMgr.autoSave();
    showConfirmation();
  });
  btns.appendChild(continueBtn);
  container.appendChild(btns);
  ui.appendChild(container);
  container.querySelector('#name-input').onkeydown = e => { if (e.key === 'Enter') continueBtn.click(); };

  setTimeout(() => { const inp = document.getElementById('name-input'); if (inp) inp.focus(); }, 200);
}

// ===================== CONFIRMACION =====================
function showConfirmation() {
  clearAllLayers();
  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';

  // Texto superior
  const ui = $ui();
  const topText = document.createElement('div');
  topText.style.cssText = 'position:absolute;top:6%;left:50%;transform:translateX(-50%);text-align:center;z-index:10';
  topText.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(9px,1.1vw,16px);margin-bottom:2%;text-shadow:0 0 10px rgba(255,215,0,0.4)">TU PERSONAJE ESTA LISTO</div>' +
    '<div style="color:#fff;font-size:clamp(8px,1vw,14px)">NOMBRE: ' + GS.nombreJugadora + '</div>';
  ui.appendChild(topText);

  // Avatar centrado grande
  UI.addChar(avatarSprites().saludo, 'avatar', { left: '50%', height: '48%', bottom: '28%' });

  UI.addButtons([
    { text: 'COMENZAR HISTORIA', action: () => showInterlude(1, 'FASE 1', 'LA INVITACION', 'cuarto', startPhase1) },
    { text: 'CAMBIAR AVATAR', action: showAvatarSelection },
    { text: 'CAMBIAR NOMBRE', action: showNameInput }
  ]);
}

// ===================== INTERLUDIOS =====================
function showInterlude(phase, title, subtitle, bgKey, nextFn) {
  clearAllLayers();
  FX.clearFade();
  UI.setBg(bgKey);
  AudioMgr.playSFX('sfxTransicion');

  const ui = $ui();
  const overlay = document.createElement('div');
  overlay.className = 'interlude-overlay';
  overlay.innerHTML =
    '<div class="interlude-phase">' + title + '</div>' +
    '<div class="interlude-subtitle">' + subtitle + '</div>';

  const bc = document.createElement('div');
  bc.appendChild(UI.createBtn('CONTINUAR', () => {
    FX.fade('out', 600).then(() => {
      clearAllLayers();
      FX.fade('in', 600);
      nextFn();
    });
  }));
  overlay.appendChild(bc);
  ui.appendChild(overlay);
}

// ===================== FASE 1: LA INVITACION =====================
function startPhase1() {
  Telemetry.startSession();
  // Cada recorrido registra sus propias decisiones. El ID y las insignias
  // se conservan; Apps Script acumula las seis opciones entre sus finales.
  GS.aceptoInvitacion = null;
  GS.aceptoBebida = null;
  GS.decisionAuto = null;
  GS.finalAlcanzado = '';
  GS.faseActual = 1;
  GS.escenaActual = 'fase1_inicio';
  SaveMgr.autoSave();
  UI.showPauseBtn();

  UI.setBg('cuarto');
  AudioMgr.playMusic('musicHabitacion');

  UI.addChar(avatarSprites().leerCelular, 'player', { left: '45%', height: '34%', bottom: '15%' });

  // Celular
  // const ch = $ch();
  // const cel = document.createElement('img');
  // cel.src = ASSETS.obj.celular;
  // cel.id = 'char-celular';
  // cel.className = 'char-sprite';
  // cel.style.cssText = 'left:55%;height:10%;bottom:35%;';
  // ch.appendChild(cel);

  setTimeout(() => {
    // FX.vibratePhone(cel);
    AudioMgr.playSFX('sfxVibrar');

    setTimeout(() => {
      UI.showDialog('NARRADOR', N('{NOMBRE} esta en su habitacion durante la noche cuando recibe un mensaje de su mejor amiga, Jimena.'), () => {
        $ui().querySelectorAll('.dialog-box').forEach(el => el.remove());
        UI.addButtons([{ text: 'VER MENSAJE', action: phase1_showPhone }]);
      });
    }, 600);
  }, 800);
}

function phase1_showPhone() {
  $ui().querySelectorAll('.btn-container').forEach(el => el.remove());

  UI.showPhone('JIMENA', [
    { text: N('{NOMBRE}! Hoy hay fiesta en la casa de Leo.'), received: true },
    { text: 'Van a ir todos.', received: true },
    { text: 'No seas aburrida, tienes que venir.', received: true }
  ], phase1_thinking);
}

function phase1_thinking() {
  $ch().innerHTML = '';
  UI.setBg('cuarto');
  UI.addChar(avatarSprites().pensar, 'player', { left: '45%', height: '34%', bottom: '15%' });

  UI.showDialog(GS.nombreJugadora, 'Mis padres me han dicho que tenga cuidado con las fiestas.', () => {
    UI.showDialog(GS.nombreJugadora, 'Pero tambien quiero salir con mis amigas.', () => {
      UI.showThought('No quiero que piensen que soy aburrida.', () => {
        phase1_decision();
      });
    });
  });
}

function phase1_decision() {
  UI.showDecision(N('QUE DEBE HACER {NOMBRE}?'), [
    { text: 'ACEPTAR LA INVITACION', action: phase1_accept },
    { text: 'RECHAZAR LA INVITACION', action: phase1_reject }
  ]);
}

function phase1_accept() {
  GS.aceptoInvitacion = true;
  GS.escenaActual = 'fase1_aceptar';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.setBg('cuarto');
  UI.showPauseBtn();
  UI.addChar(avatarSprites().hablar, 'player', { left: '45%', height: '34%', bottom: '15%' });

  UI.showDialog(GS.nombreJugadora, 'Esta bien, ire un rato.', () => {
    UI.showPhone('JIMENA', [
      { text: 'Esta bien, ire un rato.', sent: true },
      { text: 'Eso! Te espero alla.', received: true }
    ], () => {
      $ch().innerHTML = '';
      UI.addChar(avatarSprites().caminar, 'player', { left: '45%', height: '34%', bottom: '15%' });
      UI.showDialog('NARRADOR', N('{NOMBRE} decidio asistir a la fiesta. Durante la noche tendra que tomar decisiones importantes.'), () => {
        $ui().querySelectorAll('.dialog-box').forEach(el => el.remove());
        UI.addButtons([{ text: 'CONTINUAR', action: () => showInterlude(2, 'FASE 2', 'LA PRESION DEL GRUPO', 'fiesta', startPhase2) }]);
      });
    });
  });
}

function phase1_reject() {
  GS.aceptoInvitacion = false;
  GS.escenaActual = 'fase1_rechazar';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.setBg('cuarto');
  UI.showPauseBtn();
  UI.addChar(avatarSprites().hablar, 'player', { left: '45%', height: '34%', bottom: '15%' });

  UI.showPhone('JIMENA', [
    { text: 'Gracias por invitarme, Jimena, pero hoy prefiero quedarme en casa.', sent: true },
    { text: 'Bueno, sera para otra vez.', received: true }
  ], () => {
    $ch().innerHTML = '';
    UI.addChar(avatarSprites().sonreir, 'player', { left: '45%', height: '34%', bottom: '15%' });

    UI.showDialog('NARRADOR', N('{NOMBRE} decidio no asistir a la fiesta. Comprendio que no tenia que aceptar una invitacion solo por presion del grupo.'), () => {
      UI.showBadge('decision_consciente', () => {
        GS.finalAlcanzado = 'ELEGI POR MI';
        SaveMgr.autoSave();
        phase1_rejectEnding();
      });
    });
  });
}

function phase1_rejectEnding() {
  Telemetry.send();
  clearAllLayers();
  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';
  AudioMgr.playMusic('musicFinalPositivo');

  const ui = $ui();
  const panel = document.createElement('div');
  panel.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:70%;max-width:650px;background:rgba(10,0,21,0.9);border:3px solid #ffd700;border-radius:10px;padding:5% 6%;text-align:center;z-index:10';
  panel.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(10px,1.2vw,18px);margin-bottom:3%;text-shadow:0 0 10px rgba(255,215,0,0.4)">FINAL: ELEGI POR MI</div>' +
    '<div style="color:#fff;font-size:clamp(7px,0.8vw,12px);line-height:1.6;margin-bottom:4%">' +
    'Decir no tambien es una decision valida. Cuidarte no te hace menos divertida ni menos parte del grupo.</div>';

  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px';
  btns.appendChild(UI.createBtn('EXPLORAR OTRA DECISION', exploreAnotherDecision));
  btns.appendChild(UI.createBtn('NUEVA PARTIDA', () => { resetGameState(); showAvatarSelection(); }));
  btns.appendChild(UI.createBtn('MENU PRINCIPAL', showMainMenu));
  panel.appendChild(btns);
  ui.appendChild(panel);
}

// ===================== FASE 2: LA PRESION DEL GRUPO =====================
function startPhase2() {
  GS.faseActual = 2;
  GS.escenaActual = 'fase2_inicio';
  SaveMgr.autoSave();
  UI.showPauseBtn();

  UI.setBg('fiesta');
  AudioMgr.playMusic('musicFiesta');

  UI.addChar(avatarSprites().caminar, 'player', { left: '35%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.jimena.saludando, 'jimena', { left: '60%', height: '34%', bottom: '15%' });

  UI.showDialog('JIMENA', N('{NOMBRE}! Pense que no vendrias.'), () => {
    UI.showDialog('JIMENA', 'Ven, estamos todos por aqui.', () => {
      phase2_observe();
    });
  });
}

function phase2_observe() {
  UI.updateChar('player', avatarSprites().sorpresa);

  UI.showDialog('NARRADOR', 'Hay musica, luces, adolescentes conversando y algunos bebiendo.', () => {
    UI.showDialog(GS.nombreJugadora, 'Hay varias personas tomando.', () => {
      UI.showThought('Yo solo vine a pasar un rato.', () => {
        $ui().querySelectorAll('.thought-box,.dialog-box').forEach(el => el.remove());
        UI.addButtons([{ text: 'CONTINUAR', action: phase2_drinkOffer }]);
      });
    });
  });
}

function phase2_drinkOffer() {
  $ui().querySelectorAll('.btn-container').forEach(el => el.remove());

  UI.updateChar('jimena', ASSETS.chars.jimena.ofreciendo);
  UI.updateChar('player', avatarSprites().dudar);

  UI.showDialog('JIMENA', 'Toma, es solo un trago.', () => {
    UI.showDialog('JIMENA', 'No pasa nada. Todos estan tomando.', () => {
      UI.showDialog(GS.nombreJugadora, 'No estoy segura.', () => {
        UI.showThought('Se que el alcohol puede afectar mis decisiones. Pero Jimena esta insistiendo. Me siento un poco presionada.', () => {
          phase2_decision();
        });
      });
    });
  });
}

function phase2_decision() {
  UI.showDecision(N('QUE DEBE HACER {NOMBRE}?'), [
    { text: 'ACEPTAR LA BEBIDA', action: phase2_acceptDrink },
    { text: 'RECHAZAR LA BEBIDA', action: phase2_rejectDrink }
  ]);
}

function phase2_acceptDrink() {
  GS.aceptoBebida = true;
  GS.escenaActual = 'fase2_aceptar';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.setBg('fiesta');
  UI.showPauseBtn();
  AudioMgr.playMusic('musicFiesta');

  UI.addChar(avatarSprites().aceptar, 'player', { left: '35%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.jimena.sonriendo, 'jimena', { left: '60%', height: '34%', bottom: '15%' });

  setTimeout(() => {
    UI.updateChar('player', avatarSprites().beber);
  }, 600);

  setTimeout(() => {
    UI.showDialog('JIMENA', 'Ves! No era para tanto.', () => {
      // Alerta educativa
      UI.showAlert('ATENCION',
        'El alcohol puede afectar la forma en que una persona piensa, reacciona y toma decisiones, incluso cuando cree que ha bebido poco.',
        'CONTINUAR', () => {
          // Efecto de mareo
          FX.setBlur(1.5);
          UI.updateChar('player', avatarSprites().mareoLeve);

          UI.showDialog(GS.nombreJugadora, 'Me siento un poco mareada.', () => {
            UI.showThought('Creo que no estoy pensando tan claro como antes.', () => {
              $ui().querySelectorAll('.thought-box,.dialog-box').forEach(el => el.remove());
              UI.addButtons([{ text: 'CONTINUAR', action: () => showInterlude(3, 'FASE 3', 'LA DECISION DE REGRESAR', 'estacionamiento', startPhase3) }]);
            });
          });
        });
    });
  }, 1200);
}

function phase2_rejectDrink() {
  GS.aceptoBebida = false;
  GS.escenaActual = 'fase2_rechazar';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.setBg('fiesta');
  UI.showPauseBtn();
  AudioMgr.playMusic('musicFiesta');

  UI.addChar(avatarSprites().rechazar, 'player', { left: '35%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.jimena.insistiendo, 'jimena', { left: '60%', height: '34%', bottom: '15%' });

  UI.showDialog(GS.nombreJugadora, 'No, gracias. Prefiero no tomar.', () => {
    UI.showDialog('JIMENA', 'Segura? Solo es un trago.', () => {
      UI.updateChar('player', avatarSprites().hablar);
      UI.showDialog(GS.nombreJugadora, 'Si, estoy segura.', () => {
        UI.updateChar('jimena', ASSETS.chars.jimena.sonriendo);
        UI.showDialog('JIMENA', 'Bueno, esta bien. Puedes tomar gaseosa.', () => {
          // Mensaje motivador
          UI.showAlert('MANTENER TU DECISION',
            'Mantener tu decision demuestra seguridad. No necesitas consumir alcohol para divertirte o pertenecer a un grupo.',
            'CONTINUAR', () => {
              UI.showBadge('firme_decision', () => {
                $ui().querySelectorAll('.badge-popup,.alert-panel').forEach(el => el.remove());
                UI.addButtons([{ text: 'CONTINUAR', action: () => showInterlude(3, 'FASE 3', 'LA DECISION DE REGRESAR', 'estacionamiento', startPhase3) }]);
              });
            });
        });
      });
    });
  });
}

// ===================== FASE 3: LA DECISION DE REGRESAR =====================
function startPhase3() {
  GS.faseActual = 3;
  GS.escenaActual = 'fase3_inicio';
  SaveMgr.autoSave();
  UI.showPauseBtn();
  FX.resetFilters();

  UI.setBg('estacionamiento');
  AudioMgr.playMusic('musicEstacionamiento');

  if (GS.aceptoBebida) FX.setBlur(1);

  UI.addChar(avatarSprites().reposo, 'player', { left: '30%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.jimena.hablando, 'jimena', { left: '55%', height: '34%', bottom: '15%' });

  UI.showDialog('JIMENA', 'Ya es tarde. Tenemos que regresar.', () => {
    phase3_andresAppears();
  });
}

function phase3_andresAppears() {
  UI.addChar(ASSETS.chars.andres.sosteniendo, 'andres', { left: '78%', height: '39%', bottom: '15%' });

  UI.showDialog('ANDRES', 'Yo las llevo. Mi carro esta aqui.', () => {
    UI.showDialog('JIMENA', 'Perfecto, asi llegamos rapido.', () => {
      // Andres camina inestable y deja caer llaves
      UI.updateChar('andres', ASSETS.chars.andres.caminandoInestable);

      setTimeout(() => {
        UI.updateChar('andres', ASSETS.chars.andres.dejandoLlaves);
        AudioMgr.playSFX('sfxLlaves');

        setTimeout(() => {
          UI.updateChar('player', avatarSprites().sorpresa);
          phase3_observeAndres();
        }, 600);
      }, 800);
    });
  });
}

function phase3_observeAndres() {
  UI.showDialog(GS.nombreJugadora, 'Andres, has estado tomando?', () => {
    UI.updateChar('andres', ASSETS.chars.andres.hablando);
    UI.showDialog('ANDRES', 'Solo un poco. Estoy bien para manejar.', () => {
      UI.updateChar('jimena', ASSETS.chars.jimena.hablando);
      UI.showDialog('JIMENA', 'Tal vez no pasa nada. La casa no queda tan lejos.', () => {
        UI.showDialog('NARRADOR', N('{NOMBRE} debe decidir si sube al automovil o busca una forma segura de regresar.'), () => {
          phase3_decision();
        });
      });
    });
  });
}

function phase3_decision() {
  UI.showDecision(N('QUE DEBE HACER {NOMBRE}?'), [
    { text: 'SUBIR AL AUTOMOVIL CON ANDRES', action: phase3_getCar },
    { text: 'NO SUBIR Y BUSCAR UNA FORMA SEGURA DE REGRESAR', action: phase3_dontGetCar }
  ]);
}

function phase3_getCar() {
  GS.decisionAuto = 'subir';
  GS.escenaActual = 'fase3_subir';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.showPauseBtn();

  // Interior del auto
  UI.setBg('interiorAuto');
  AudioMgr.playMusic('musicAuto');
  AudioMgr.playSFX('sfxPuerta');

  // UI.addChar(ASSETS.chars.andres.sentadoCarro, 'andres', { left: '30%', height: '38%', bottom: '15%' });
  // UI.addChar(avatarSprites().miedo, 'player', { left: '70%', height: '34%', bottom: '15%' });
  // UI.addChar(ASSETS.chars.jimena.preocupada, 'jimena', { left: '50%', height: '34%', bottom: '15%' });

  FX.startSway(0.8);

  UI.showDialog(GS.nombreJugadora, 'Andres, baja la velocidad.', () => {
    UI.updateChar('andres', ASSETS.chars.andres.sentadoCarroDesorientado);
    UI.showDialog('ANDRES', 'Tranquila, yo manejo bien.', () => {
      phase3_accident();
    });
  });
}

async function phase3_accident() {
  $ui().querySelectorAll('.dialog-box,.thought-box').forEach(el => el.remove());

  // Efectos del accidente
  AudioMgr.playSFX('sfxBocina');
  FX.shakeCamera(8, 400);
  FX.startSway(2);

  await wait(300);
  await FX.flashWhite(200);
  AudioMgr.playSFX('sfxFreno');
  FX.shakeCamera(10, 500);

  await wait(200);
  AudioMgr.playSFX('sfxAutoChoque');
  FX.shakeCamera(12, 600);

  await wait(400);
  FX.stopSway();
  AudioMgr.playSFX('sfxFundido');
  await FX.fade('out', 400);

  clearAllLayers();
  AudioMgr.stopMusic();
  FX.clearFade();

  // Noticiero
  phase3_newsScene();
}

function phase3_newsScene() {
  UI.setBg('noticiero');

  // NO agregar texto encima - la imagen del noticiero ya tiene el texto incluido
  const ui = $ui();
  const bc = document.createElement('div');
  bc.className = 'btn-container';
  bc.style.bottom = '3%';
  bc.appendChild(UI.createBtn('CONTINUAR', () => {
    phase3_carEnding();
  }));
  ui.appendChild(bc);

  AudioMgr.playMusic('musicFinalRiesgo');
}

function phase3_carEnding() {
  clearAllLayers();

  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:#050010"></div>';

  GS.finalAlcanzado = 'CONSECUENCIAS IRREVERSIBLES';
  SaveMgr.autoSave();
  Telemetry.send();

  const ui = $ui();
  const panel = document.createElement('div');
  panel.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:72%;max-width:680px;background:rgba(10,0,21,0.95);border:3px solid #e84393;border-radius:10px;padding:5% 6%;text-align:center;z-index:10';
  panel.innerHTML =
    '<div style="color:#fff;font-size:clamp(7px,0.85vw,12px);line-height:1.6;margin-bottom:3%">' +
    'Subir a un vehiculo conducido por alguien que ha bebido puede tener consecuencias irreversibles.</div>' +
    '<div style="color:#e84393;font-size:clamp(7px,0.8vw,11px);line-height:1.6;margin-bottom:4%">' +
    'Si alguien ha consumido alcohol, no debe conducir. Buscar ayuda, llamar a un familiar o pedir transporte seguro puede salvar vidas.</div>';

  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px';
  btns.appendChild(UI.createBtn('CAMBIAR DECISION', () => {
    clearAllLayers();
    FX.clearFade();
    FX.resetFilters();
    GS.faseActual = 3;
    startPhase3();
  }));
  btns.appendChild(UI.createBtn('NUEVA PARTIDA', () => { resetGameState(); showAvatarSelection(); }));
  btns.appendChild(UI.createBtn('MENU PRINCIPAL', showMainMenu));
  panel.appendChild(btns);
  ui.appendChild(panel);
}

function phase3_dontGetCar() {
  GS.decisionAuto = 'noSubir';
  GS.escenaActual = 'fase3_noSubir';
  SaveMgr.autoSave();

  clearAllLayers();
  UI.setBg('estacionamiento');
  UI.showPauseBtn();
  AudioMgr.playMusic('musicReflexion');

  if (GS.aceptoBebida) FX.setBlur(1);

  UI.addChar(avatarSprites().pensar, 'player', { left: '30%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.jimena.sorprendida, 'jimena', { left: '55%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.andres.hablando, 'andres', { left: '78%', height: '34%', bottom: '15%' });

  UI.showThought('Aunque Andres haya bebido un poco, podria ocurrir un accidente.', () => {
    UI.updateChar('player', avatarSprites().hablar);
    phase3_dontGetCar_talk();
  });
}

function phase3_dontGetCar_talk() {
  UI.showDialog(GS.nombreJugadora, 'No voy a subir. Has estado tomando y no es seguro.', () => {
    UI.showDialog('ANDRES', 'Estoy bien, no exageres.', () => {
      UI.showDialog(GS.nombreJugadora, 'Prefiero llegar tarde, pero llegar segura.', () => {
        UI.updateChar('jimena', ASSETS.chars.jimena.preocupada);
        UI.showDialog('JIMENA', 'Tienes razon. Mejor buscamos otra forma de regresar.', () => {
          phase3_callParents();
        });
      });
    });
  });
}

function phase3_callParents() {
  UI.updateChar('player', avatarSprites().llamar);
  AudioMgr.playSFX('sfxNotificacion');

  setTimeout(() => {
    UI.showAlert('DECISION RESPONSABLE',
      'Elegir un transporte seguro es una decision responsable. Pedir ayuda a tiempo puede proteger tu vida y la de otras personas.',
      'CONTINUAR', () => {
        UI.showBadge('regreso_seguro', () => {
          $ui().querySelectorAll('.badge-popup,.alert-panel').forEach(el => el.remove());
          UI.addButtons([{ text: 'CONTINUAR', action: () => showInterlude(4, 'FASE 4', 'REGRESO A CASA', 'sala', startPhase4) }]);
        });
      });
  }, 600);
}

// ===================== FASE 4: REGRESO A CASA =====================
function startPhase4() {
  GS.faseActual = 4;
  GS.escenaActual = 'fase4_inicio';
  SaveMgr.autoSave();
  UI.showPauseBtn();
  FX.resetFilters();

  UI.setBg('sala');
  AudioMgr.playMusic('musicReflexion');

  if (GS.aceptoBebida) {
    phase4_withDrink();
  } else {
    phase4_withoutDrink();
  }
}

// --- Ruta: acepto la bebida ---
function phase4_withDrink() {
  UI.addChar(avatarSprites().caminar, 'player', { left: '32%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.madre.preocupada, 'madre', { left: '65%', height: '47%', bottom: '15%' });
  UI.addChar(ASSETS.chars.padre.preocupado, 'padre', { left: '83%', height: '47%', bottom: '15%' });

  UI.showDialog('MADRE', N('{NOMBRE}, nos preocupamos mucho.'), () => {
    UI.showDialog('MADRE', 'Notamos que has bebido.', () => {
      UI.updateChar('padre', ASSETS.chars.padre.hablando);
      UI.showDialog('PADRE', 'Nos alegra que no hayas subido a ese auto.', () => {
        UI.showDialog('PADRE', 'Pero tambien necesitamos hablar sobre lo que paso.', () => {
          phase4_withDrink_talk();
        });
      });
    });
  });
}

function phase4_withDrink_talk() {
  UI.updateChar('player', avatarSprites().hablar);

  UI.showDialog(GS.nombreJugadora, 'No queria quedar mal con Jimena. Acepte la bebida por presion.', () => {
    UI.updateChar('madre', ASSETS.chars.madre.hablando);
    UI.showDialog('MADRE', 'Entendemos que la presion del grupo puede ser fuerte. Pero tu bienestar siempre debe estar primero.', () => {
      UI.updateChar('padre', ASSETS.chars.padre.hablando);
      UI.showDialog('PADRE', 'El alcohol puede afectar tus decisiones.', () => {
        UI.showDialog('PADRE', 'Hoy elegiste no subir al auto, y eso fue importante. Pero tambien debes aprender a poner limites desde el inicio.', () => {
          UI.updateChar('player', avatarSprites().reflexionar);
          UI.showDialog(GS.nombreJugadora, 'Tienen razon. No debi aceptar solo para sentirme parte del grupo.', () => {
            UI.showDialog(GS.nombreJugadora, 'La proxima vez dire no desde el principio.', () => {
              phase4_withDrink_badge();
            });
          });
        });
      });
    });
  });
}

function phase4_withDrink_badge() {
  UI.showBadge('aprendi_a_tiempo', () => {
    GS.finalAlcanzado = 'APRENDI A TIEMPO';
    SaveMgr.autoSave();

    $ui().querySelectorAll('.badge-popup').forEach(el => el.remove());

    UI.showAlert('REFLEXION',
      'Cometer un error no significa que todo este perdido. Reconocerlo, aprender y tomar mejores decisiones tambien es una forma de cuidarte.',
      'RESULTADOS', () => {
        showFinalMessages();
      });
  });
}

// --- Ruta: rechazo la bebida ---
function phase4_withoutDrink() {
  UI.addChar(avatarSprites().sonreir, 'player', { left: '32%', height: '34%', bottom: '15%' });
  UI.addChar(ASSETS.chars.madre.sonriendo, 'madre', { left: '65%', height: '47%', bottom: '15%' });
  UI.addChar(ASSETS.chars.padre.reposando, 'padre', { left: '83%', height: '47%', bottom: '15%' });

  UI.showDialog('MADRE', 'Nos alegra que hayas llegado bien.', () => {
    UI.updateChar('padre', ASSETS.chars.padre.hablando);
    UI.showDialog('PADRE', 'Como estuvo la fiesta?', () => {
      phase4_withoutDrink_talk();
    });
  });
}

function phase4_withoutDrink_talk() {
  UI.updateChar('player', avatarSprites().hablar);

  UI.showDialog(GS.nombreJugadora, 'Jimena me ofrecio una bebida, pero no acepte.', () => {
    UI.showDialog(GS.nombreJugadora, 'Despues Andres quiso llevarnos, pero habia estado tomando. Preferi no subir al auto.', () => {
      UI.updateChar('madre', ASSETS.chars.madre.hablando);
      UI.showDialog('MADRE', 'Tomaste decisiones muy importantes.', () => {
        UI.updateChar('padre', ASSETS.chars.padre.sonriendo);
        UI.showDialog('PADRE', 'Supiste cuidarte y tambien cuidaste a los demas. Eso demuestra madurez.', () => {
          UI.updateChar('player', avatarSprites().reflexionar);
          UI.showDialog(GS.nombreJugadora, 'Al principio tuve miedo de que pensaran que era aburrida.', () => {
            UI.showDialog(GS.nombreJugadora, 'Pero entendi que no necesito beber ni arriesgarme para pertenecer a un grupo.', () => {
              UI.updateChar('madre', ASSETS.chars.madre.sonriendo);
              UI.showDialog('MADRE', 'Exacto. Las amistades verdaderas respetan tus decisiones.', () => {
                UI.updateChar('padre', ASSETS.chars.padre.hablando);
                UI.showDialog('PADRE', 'Y cuando algo no es seguro, pedir ayuda siempre es una buena opcion.', () => {
                  phase4_withoutDrink_badge();
                });
              });
            });
          });
        });
      });
    });
  });
}

function phase4_withoutDrink_badge() {
  UI.showBadge('me_cuide_bien', () => {
    GS.finalAlcanzado = 'ME CUIDE Y DECIDI BIEN';
    SaveMgr.autoSave();

    $ui().querySelectorAll('.badge-popup').forEach(el => el.remove());

    UI.showAlert('REFLEXION',
      'Mantener tus limites, rechazar el alcohol y elegir un regreso seguro son decisiones que protegen tu vida y tu futuro.',
      'RESULTADOS', () => {
        showFinalMessages();
      });
  });
}

// ===================== MENSAJES FINALES =====================
function showFinalMessages() {
  Telemetry.send();
  clearAllLayers();
  FX.resetFilters();
  AudioMgr.playMusic('musicFinalPositivo');

  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';
  FX.createStars(bg, 20);

  const ui = $ui();
  const panel = document.createElement('div');
  panel.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:72%;max-width:680px;background:rgba(10,0,21,0.9);border:3px solid #9b4dca;border-radius:10px;padding:5% 6%;text-align:center;z-index:10';
  panel.innerHTML =
    '<div style="color:#ffd700;font-size:clamp(8px,0.95vw,14px);line-height:1.8;margin-bottom:3%">LAS DECISIONES NO SIEMPRE SON FACILES.</div>' +
    '<div style="color:#fff;font-size:clamp(7px,0.8vw,12px);line-height:1.8;margin-bottom:3%">RECONOCER LOS RIESGOS, MANTENER TUS LIMITES Y PEDIR AYUDA PUEDE PROTEGER TU VIDA Y LA DE OTRAS PERSONAS.</div>' +
    '<div style="color:#e84393;font-size:clamp(8px,0.95vw,14px);line-height:1.8;margin-bottom:5%;animation:neonPulse 2s infinite">TU HISTORIA PUEDE CAMBIAR CON UNA DECISION.</div>';

  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px';
  btns.appendChild(UI.createBtn('VER INSIGNIAS', () => showBadgeGallery(showResults)));
  btns.appendChild(UI.createBtn('MENU PRINCIPAL', showMainMenu));
  btns.appendChild(UI.createBtn('CONTINUAR', showResults));
  panel.appendChild(btns);
  ui.appendChild(panel);

  FX.spawnParticles();
}

// ===================== RESULTADOS =====================
function showResults() {
  clearAllLayers();
  AudioMgr.playMusic('musicFinalPositivo');

  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';

  const ui = $ui();
  const screen = document.createElement('div');
  screen.className = 'results-screen';

  screen.innerHTML = '<div class="results-title">HISTORIA DE ' + GS.nombreJugadora + '</div>';

  // XP
  const xpSection = document.createElement('div');
  xpSection.className = 'results-section';
  xpSection.innerHTML =
    '<div class="results-label">XP TOTAL</div>' +
    '<div class="results-value" style="color:#00ff88;font-size:clamp(12px,1.4vw,20px)">' + GS.xpTotal + ' XP</div>';
  screen.appendChild(xpSection);

  // Reconocimiento
  let reconocimiento = '', reconMsg = '';
  if (GS.xpTotal >= 100) {
    reconocimiento = 'LIDER DEL AUTOCUIDADO';
    reconMsg = 'Mantuviste limites, buscaste seguridad y aprendiste de la experiencia.';
  } else if (GS.xpTotal >= 60) {
    reconocimiento = 'DECISORA RESPONSABLE';
    reconMsg = 'Tus decisiones muestran capacidad para reconocer riesgos.';
  } else if (GS.xpTotal >= 25) {
    reconocimiento = 'APRENDIZ DE DECISIONES CONSCIENTES';
    reconMsg = 'Has identificado alternativas para protegerte.';
  } else {
    reconocimiento = 'PRIMERA OPORTUNIDAD DE APRENDIZAJE';
    reconMsg = 'Cada decision permite reconocer nuevas formas de cuidarte.';
  }

  const reconSection = document.createElement('div');
  reconSection.className = 'results-section';
  reconSection.innerHTML =
    '<div class="results-label">RECONOCIMIENTO</div>' +
    '<div class="results-value" style="color:#ffd700">' + reconocimiento + '</div>' +
    '<div style="color:#e0d0ff;font-size:clamp(6px,0.65vw,9px);margin-top:1%;line-height:1.5">' + reconMsg + '</div>';
  screen.appendChild(reconSection);

  // Insignias obtenidas
  const badgeSection = document.createElement('div');
  badgeSection.className = 'results-section';
  badgeSection.innerHTML = '<div class="results-label">INSIGNIAS OBTENIDAS</div>';

  if (GS.insigniasDesbloqueadas.length === 0) {
    badgeSection.innerHTML += '<div class="results-value" style="font-size:clamp(6px,0.7vw,10px)">Ninguna insignia desbloqueada en esta partida.</div>';
  } else {
    GS.insigniasDesbloqueadas.forEach(id => {
      const badge = BADGES_DATA.find(b => b.id === id);
      if (badge) {
        badgeSection.innerHTML += '<div style="color:#fff;font-size:clamp(6px,0.7vw,10px);margin:4px 0">&#9733; ' + badge.name + ' (+' + badge.xp + ' XP)</div>';
      }
    });
  }
  screen.appendChild(badgeSection);

  // Botones
  const btns = document.createElement('div');
  btns.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:16px;margin-top:3%';
  btns.appendChild(UI.createBtn('VER INSIGNIAS', () => showBadgeGallery(showResults)));
  btns.appendChild(UI.createBtn('EXPLORAR OTRA DECISION', exploreAnotherDecision));
  btns.appendChild(UI.createBtn('NUEVA PARTIDA', () => { resetGameState(); showAvatarSelection(); }));
  btns.appendChild(UI.createBtn('MENU PRINCIPAL', showMainMenu));
  screen.appendChild(btns);

  ui.appendChild(screen);
}

// Comparte el mismo regreso al inicio desde los finales y las insignias.
function exploreAnotherDecision() {
  if (!GS.partidaId) return;
  clearAllLayers();
  FX.clearFade();
  FX.resetFilters();
  startPhase1();
}

// ===================== GALERIA DE INSIGNIAS =====================
function showBadgeGallery(returnFn) {
  // Al entrar desde el menu tras recargar, recupera tambien el ID guardado.
  if (!GS.partidaId) SaveMgr.load();
  clearAllLayers();

  const bg = $bg();
  bg.innerHTML = '<div style="width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,#1a0a2e,#050010)"></div>';

  const ui = $ui();
  const gallery = document.createElement('div');
  gallery.className = 'badge-gallery';

  gallery.innerHTML = '<div style="text-align:center;color:#ffd700;font-size:clamp(10px,1.2vw,18px);margin-bottom:2%">GALERIA DE INSIGNIAS</div>';

  const grid = document.createElement('div');
  grid.className = 'badge-grid';

  BADGES_DATA.forEach(badge => {
    const unlocked = GS.insigniasDesbloqueadas.includes(badge.id);
    const card = document.createElement('div');
    card.className = 'badge-card ' + (unlocked ? 'unlocked' : 'locked');

    if (unlocked) {
      card.innerHTML =
        '<div class="badge-icon">' + badge.icon + '</div>' +
        '<div class="badge-card-name">' + badge.name + '</div>' +
        '<div class="badge-card-xp">+' + badge.xp + ' XP</div>' +
        '<div class="badge-card-desc">' + badge.desc + '</div>';
    } else {
      card.innerHTML =
        '<div class="badge-icon">?</div>' +
        '<div class="badge-card-name">???</div>' +
        '<div class="badge-card-desc">AUN NO DESBLOQUEADA</div>';
    }
    grid.appendChild(card);
  });
  gallery.appendChild(grid);

  const bc = document.createElement('div');
  bc.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px;margin-top:3%';
  const exploreBtn = UI.createBtn('EXPLORAR OTRA DECISION', exploreAnotherDecision);
  if (!GS.partidaId) exploreBtn.classList.add('disabled');
  exploreBtn.setAttribute('aria-disabled', String(!GS.partidaId));
  bc.appendChild(exploreBtn);
  bc.appendChild(UI.createBtn('VOLVER', returnFn || showMainMenu));
  gallery.appendChild(bc);

  ui.appendChild(gallery);
}

// ===================== CARGAR PARTIDA =====================
function loadGame() {
  if (!SaveMgr.load()) { showMainMenu(); return; }

  const sceneMap = {
    'fase1_inicio': startPhase1,
    'fase1_aceptar': () => showInterlude(2, 'FASE 2', 'LA PRESION DEL GRUPO', 'fiesta', startPhase2),
    'fase1_rechazar': phase1_rejectEnding,
    'fase2_inicio': startPhase2,
    'fase2_aceptar': () => showInterlude(3, 'FASE 3', 'LA DECISION DE REGRESAR', 'estacionamiento', startPhase3),
    'fase2_rechazar': () => showInterlude(3, 'FASE 3', 'LA DECISION DE REGRESAR', 'estacionamiento', startPhase3),
    'fase3_inicio': startPhase3,
    'fase3_subir': phase3_carEnding,
    'fase3_noSubir': () => showInterlude(4, 'FASE 4', 'REGRESO A CASA', 'sala', startPhase4),
    'fase4_inicio': startPhase4
  };

  const fn = sceneMap[GS.escenaActual];
  if (fn) {
    clearAllLayers();
    FX.clearFade();
    fn();
  } else {
    const phaseMap = {
      1: startPhase1,
      2: startPhase2,
      3: startPhase3,
      4: startPhase4
    };
    const phaseFn = phaseMap[GS.faseActual];
    if (phaseFn) { clearAllLayers(); FX.clearFade(); phaseFn(); }
    else showMainMenu();
  }
}
