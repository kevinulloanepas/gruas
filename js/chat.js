// ── Grúas Elite – Chatbot IA sin API (respuestas inteligentes locales) ──
(function () {

  const QUICK = ['🚨 Necesito una grúa', '💰 Precios y tarifas', '📍 Cobertura', '⏱️ Tiempo de llegada', '📞 Contacto'];

  // Base de conocimiento
  const KB = [
    {
      keys: ['emergencia', 'auxilio', 'varado', 'quedé', 'quede', 'no arranca', 'avería', 'averia', 'necesito una grúa', 'necesito grua', 'grúa ya', 'urgente', 'ayuda'],
      reply: '🚨 <strong>¡Entendido, es una emergencia!</strong><br><br>Llama ahora mismo a:<br><strong style="font-size:1.1rem;">📞 +57 324 8124991</strong> o <strong style="font-size:1.1rem;">📞 +57 315 3659145</strong><br><br>También puedes escribirnos por <a href="https://wa.me/573248124991" target="_blank" style="color:var(--primary);font-weight:700;">WhatsApp aquí</a> y un operador te atiende al instante. ¿En qué parte de Cali estás?'
    },
    {
      keys: ['precio', 'costo', 'cuanto', 'cuánto', 'tarifa', 'cobran', 'vale', 'valor', 'presupuesto', 'cotización', 'cotizacion'],
      reply: '💰 <strong>Nuestras tarifas:</strong><br><br>🔧 Asistencia vial (llanta, corriente) → desde <strong>$120.000</strong><br>🚨 Grúa de emergencia → desde <strong>$120.000</strong><br>🚗 Transporte de vehículo → desde <strong>$120.000</strong><br>💥 Arrastre por accidente → desde <strong>$120.000</strong><br>🏗️ Cama baja / maquinaria → cotización especial<br><br>Los precios varían según distancia. ¿Quieres una cotización exacta?'
    },
    {
      keys: ['cobertura', 'zona', 'sector', 'municipio', 'llegan', 'atienden', 'dónde', 'donde', 'cubren'],
      reply: '📍 <strong>Nuestra cobertura:</strong><br><br>✅ Cali (todas las comunas)<br>✅ Palmira y Candelaria<br>✅ Yumbo y La Cumbre<br>✅ Jamundí y Puerto Tejada<br>✅ Buenaventura<br>✅ Buga y Tuluá<br>✅ Vía Panamericana Cali – Bogotá<br>✅ Vía Cali – Buenaventura<br><br>¿Estás en alguna de estas zonas?'
    },
    {
      keys: ['tiempo', 'cuánto tarda', 'cuanto tarda', 'demoran', 'demora', 'llegan rápido', 'rapido', 'rápido', 'tardanza', 'espera', 'minutos'],
      reply: '⏱️ <strong>Tiempos de respuesta:</strong><br><br>🏙️ Cali ciudad: <strong>20 a 35 minutos</strong> promedio<br>🌆 Área metropolitana: <strong>35 a 60 minutos</strong><br>🛣️ Vías nacionales: según ubicación<br><br>Tenemos unidades distribuidas en toda la ciudad para garantizar la respuesta más rápida. ¿En qué zona estás?'
    },
    {
      keys: ['contacto', 'teléfono', 'telefono', 'número', 'numero', 'whatsapp', 'llamar', 'escribir', 'correo', 'email', 'dirección', 'direccion'],
      reply: '📞 <strong>Nuestros canales de contacto:</strong><br><br>📱 Línea 1: <strong>+57 324 8124991</strong><br>📱 Línea 2: <strong>+57 315 3659145</strong><br>📧 Correo: contacto@gruaselite.com<br>📍 Dirección: Carrera 5 #12-23, Cali<br>🕐 Atención: <strong>24 horas / 7 días</strong><br><br><a href="https://wa.me/573248124991" target="_blank" style="color:var(--primary);font-weight:700;">💬 Abrir WhatsApp ahora</a>'
    },
    {
      keys: ['accidente', 'choque', 'chocó', 'choco', 'golpe', 'volcado', 'volcó', 'colisión', 'colision'],
      reply: '💥 <strong>Servicio de arrastre por accidente</strong><br><br>Entendemos que es una situación difícil. Nuestro equipo actúa con cuidado y profesionalismo.<br><br>✅ Traslado seguro preservando el vehículo<br>✅ Coordinación con autoridades si es necesario<br>✅ Te llevamos al taller que prefieras<br><br>📞 Llama ya: <strong>+57 324 8124991</strong>'
    },
    {
      keys: ['llanta', 'pinchada', 'pinchazo', 'rueda', 'cambio de llanta'],
      reply: '🔧 <strong>Cambio de llanta en vía</strong><br><br>Podemos ir donde estás y cambiar la llanta pinchada por el repuesto de tu vehículo.<br><br>💰 Desde <strong>$120.000 COP</strong><br>⏱️ Llegamos en 20-35 minutos<br><br>¿Tienes llanta de repuesto en el vehículo? Si no, también podemos remolcarte al vulcanizador más cercano.'
    },
    {
      keys: ['corriente', 'batería', 'bateria', 'descargado', 'descargada', 'no enciende', 'paso de corriente'],
      reply: '🔋 <strong>Paso de corriente</strong><br><br>Si tu batería está descargada, vamos donde estás y arrancamos tu vehículo al instante.<br><br>💰 Desde <strong>$120.000 COP</strong><br>⏱️ Llegamos en 20-35 minutos en Cali<br><br>📞 Llama: <strong>+57 324 8124991</strong>'
    },
    {
      keys: ['gasolina', 'combustible', 'sin gasolina', 'sin gasoil', 'se quedó sin', 'diesel'],
      reply: '⛽ <strong>Suministro de combustible de emergencia</strong><br><br>Si te quedaste sin gasolina en vía, llevamos combustible hasta donde estás para que puedas llegar a una estación.<br><br>💰 Desde <strong>$120.000 COP</strong> + costo del combustible<br><br>📞 Llama: <strong>+57 324 8124991</strong>'
    },
    {
      keys: ['cama baja', 'maquinaria', 'camión', 'camion', 'moto', 'motocicleta', 'pesado', 'volqueta'],
      reply: '🏗️ <strong>Servicio de cama baja</strong><br><br>Contamos con plataformas especiales para:<br>✅ Maquinaria industrial y agrícola<br>✅ Vehículos pesados y camiones<br>✅ Motos de alto cilindraje<br>✅ Vehículos de colección y alta gama<br><br>El precio varía según dimensiones y peso. Llámanos para cotizar: <strong>+57 324 8124991</strong>'
    },
    {
      keys: ['pago', 'pagar', 'efectivo', 'transferencia', 'nequi', 'daviplata', 'tarjeta', 'cómo pago', 'como pago'],
      reply: '💳 <strong>Medios de pago:</strong><br><br>✅ Efectivo<br>✅ Transferencia bancaria<br>✅ Nequi / Daviplata<br>✅ Tarjeta débito/crédito<br><br>Siempre te decimos el precio <strong>antes</strong> de iniciar el servicio. Sin cobros ocultos ni sorpresas.'
    },
    {
      keys: ['seguro', 'aseguradora', 'soat', 'póliza', 'poliza', 'axa', 'sura', 'bolívar', 'bolivar'],
      reply: '🛡️ <strong>Trabajamos con seguros</strong><br><br>Podemos coordinar directamente con tu aseguradora si el servicio está cubierto por tu póliza. Solo necesitamos los datos de tu seguro.<br><br>Llámanos y te orientamos: <strong>+57 324 8124991</strong>'
    },
    {
      keys: ['servicio', 'servicios', 'qué ofrecen', 'que ofrecen', 'qué hacen', 'que hacen'],
      reply: '🚛 <strong>Nuestros servicios:</strong><br><br>🚨 Grúa de emergencia<br>💥 Arrastre por accidente<br>🚗 Transporte de vehículos<br>🏗️ Cama baja (vehículos pesados)<br>⛰️ Rescate en zonas difíciles<br>🔧 Asistencia vial (llanta, corriente, combustible)<br><br>¿Sobre cuál quieres más información?'
    },
    {
      keys: ['horario', 'hora', 'horas', 'disponible', 'abierto', 'atienden de noche', 'noche', 'madrugada', 'domingo', 'festivo'],
      reply: '🕐 <strong>Atendemos 24 horas, los 7 días de la semana</strong>, incluyendo domingos y festivos.<br><br>No importa si es de madrugada o en un día no hábil — siempre hay un operador disponible para atenderte. 💪'
    },
    {
      keys: ['gracias', 'muchas gracias', 'thank', 'perfecto', 'genial', 'excelente', 'ok', 'listo', 'bueno'],
      reply: '😊 ¡Con mucho gusto! Recuerda que estamos disponibles <strong>24/7</strong> para cualquier emergencia.<br><br>📞 <strong>+57 324 8124991</strong><br>📞 <strong>+57 315 3659145</strong><br><br>¿Hay algo más en lo que pueda ayudarte?'
    },
    {
      keys: ['hola', 'buenas', 'buenos días', 'buenas tardes', 'buenas noches', 'hey', 'buen día'],
      reply: '👋 ¡Hola! Bienvenido al asistente de <strong>Grúas Elite</strong>.<br><br>Estoy aquí para ayudarte con información sobre nuestros servicios, precios, cobertura o para coordinar una atención.<br><br>¿En qué puedo ayudarte hoy?'
    }
  ];

  const DEFAULT = '🤔 Entiendo tu consulta. Para darte la mejor atención, te recomiendo contactarnos directamente:<br><br>📞 <strong>+57 324 8124991</strong><br>📞 <strong>+57 315 3659145</strong><br>💬 <a href="https://wa.me/573248124991" target="_blank" style="color:var(--primary);font-weight:700;">WhatsApp</a><br><br>¿Puedo ayudarte con algo más? Puedes preguntarme sobre precios, cobertura, servicios o tiempos de respuesta.';

  let open = false;

  // ── Build HTML ──
  const btn = document.createElement('button');
  btn.id = 'chat-btn';
  btn.innerHTML = `<span id="chat-ico">🤖</span><span id="chat-badge">1</span>`;

  const win = document.createElement('div');
  win.id = 'chat-window';
  win.innerHTML = `
    <div id="chat-header">
      <div class="chat-av">🚛</div>
      <div class="chat-info">
        <div class="cname">Asistente Grúas Elite</div>
        <div class="cstatus">En línea ahora</div>
      </div>
      <button id="chat-close" title="Cerrar">✕</button>
    </div>
    <div id="chat-msgs"></div>
    <div class="quick-btns" id="quick-btns"></div>
    <div id="chat-foot">
      <input id="chat-inp" type="text" placeholder="Escribe tu pregunta..." autocomplete="off" />
      <button id="chat-snd" title="Enviar">➤</button>
    </div>`;

  document.body.appendChild(btn);
  document.body.appendChild(win);

  const msgs   = document.getElementById('chat-msgs');
  const inp    = document.getElementById('chat-inp');
  const snd    = document.getElementById('chat-snd');
  const qb     = document.getElementById('quick-btns');
  const badge  = document.getElementById('chat-badge');

  // Botones rápidos
  QUICK.forEach(t => {
    const b = document.createElement('button');
    b.className = 'q-btn';
    b.textContent = t;
    b.onclick = () => sendMsg(t);
    qb.appendChild(b);
  });

  // Mensaje de bienvenida
  setTimeout(() => addMsg('bot', '¡Hola! 👋 Soy el asistente virtual de <strong>Grúas Elite</strong>. Estoy disponible 24/7 para ayudarte.<br><br>¿En qué puedo ayudarte hoy?'), 300);

  // Toggle chat
  btn.onclick = () => {
    open = !open;
    win.classList.toggle('open', open);
    btn.querySelector('#chat-ico').textContent = open ? '✕' : '🤖';
    if (open) { badge.style.display = 'none'; inp.focus(); scrollDown(); }
  };
  document.getElementById('chat-close').onclick = () => {
    open = false;
    win.classList.remove('open');
    btn.querySelector('#chat-ico').textContent = '🤖';
  };

  // Enviar
  snd.onclick = () => sendMsg(inp.value.trim());
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(inp.value.trim()); }
  });

  function sendMsg(text) {
    if (!text) return;
    inp.value = '';
    addMsg('user', text);
    qb.style.display = 'none';

    // Simular que "escribe"
    const typing = document.createElement('div');
    typing.className = 'typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(typing);
    scrollDown();

    setTimeout(() => {
      typing.remove();
      const reply = getReply(text);
      addMsg('bot', reply);
    }, 700 + Math.random() * 500);
  }

  function getReply(text) {
    const t = text.toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, ''); // quitar tildes para comparar
    for (const entry of KB) {
      if (entry.keys.some(k => t.includes(k.normalize('NFD').replace(/[̀-ͯ]/g, '')))) {
        return entry.reply;
      }
    }
    return DEFAULT;
  }

  function addMsg(role, html) {
    const d = document.createElement('div');
    d.className = `msg ${role}`;
    d.innerHTML = html;
    msgs.appendChild(d);
    scrollDown();
  }

  function scrollDown() {
    setTimeout(() => { msgs.scrollTop = msgs.scrollHeight; }, 60);
  }

})();
