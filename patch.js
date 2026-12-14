  // 3. Arsenal 3D (Armas + Paredes de Gel deslizáveis)
  const ARMAS_DB = [
    {id:'desert', n:'Desert Eagle', glb:'./desert.glb', som:'./som_desert.mp3', preco:500, dano:68, desc:'Pistola semiautomática de altíssimo calibre. Letal no Capa.'},
    {id:'ump', n:'UMP', glb:'./ump.glb', som:'./som_ump.mp3', preco:1200, dano:32, desc:'Submetralhadora tática equilibrada com boa penetração.'},
    {id:'mp40', n:'MP40', glb:'./mp40.glb', som:'./som_mp40.mp3', preco:1600, dano:27, desc:'Cadência extrema para curta distância.'},
    {id:'xm8', n:'XM8', glb:'./xm8.glb', som:'./som_xm8.mp3', preco:1500, dano:38, desc:'Fuzil de assalto leve com mira integrada.'},
    {id:'carabina', n:'Carabina', glb:'./carabina.glb', som:'./som_carabina.mp3', preco:1800, dano:54, desc:'Rifle de longo alcance com dano pesado.'},
    {id:'doze', n:'Doze M1887 (BauBau)', glb:'./doze.glb', som:'./som_doze.mp3', preco:1700, dano:115, desc:'Escopeta de cano duplo devastadora de perto.'}
  ];
  const GELOS_DB = [
    {id:'gelo1', n:'Parede de Gel Clássica', glb:'./gloowall.glb', desc:'Barreira criogênica padrão de ativação instantânea.'},
    {id:'gelo2', n:'Parede de Gel Rubi', glb:'./glowall_red_skin.glb', desc:'Blindagem vermelha reforçada de alta resistência.'},
    {id:'gelo3', n:'Gelo Bunker Caveira', glb:'./icewall_bunker_sugarskull.glb', desc:'Muralha temática Sugar Skull com escudo frontal.'}
  ];

  let eqArma = ARMAS_DB[0], eqGelo = GELOS_DB[0], arsTab = 'armas', arsSel = 0, arsAnimId = null;

  function abrirArsenal3D(tab, idx){
    arsTab = tab || 'armas'; arsSel = idx || 0;
    const lista = arsTab === 'armas' ? ARMAS_DB : GELOS_DB;
    const item = lista[arsSel] || lista[0];
    const isEq = arsTab === 'armas' ? (eqArma.id === item.id) : (eqGelo.id === item.id);
    const popEl = E('pop'); popEl.className = 'box wide'; E('veu').className = 'on'; popEl.innerHTML = '';

    const xb = document.createElement('button'); xb.className = 'xb'; xb.textContent = '✕'; xb.onclick = fechar;
    const h2 = document.createElement('h2'); h2.textContent = 'ARSENAL 3D';
    const tabs = document.createElement('div'); tabs.className = 'tabs';
    const t1 = document.createElement('button'); t1.className = arsTab==='armas'?'on':''; t1.textContent = 'ARMAS (6)'; t1.onclick = () => abrirArsenal3D('armas', 0);
    const t2 = document.createElement('button'); t2.className = arsTab==='gelos'?'on':''; t2.textContent = 'PAREDES DE GEL (3)'; t2.onclick = () => abrirArsenal3D('gelos', 0);
    tabs.append(t1, t2);

    const wrap = document.createElement('div'); wrap.className = 'arsWrap';
    const cvA = document.createElement('canvas'); cvA.id = 'arsCanvas'; cvA.width = 380; cvA.height = 220;
    const info = document.createElement('div'); info.style.textAlign = 'left';
    const nm = document.createElement('div'); nm.style.cssText = 'font-size:26px;font-weight:800;color:#f6b72b'; nm.textContent = item.n;
    const stx = document.createElement('div'); stx.style.cssText = 'color:#4ade80;font-size:16px;margin:4px 0';
    stx.textContent = item.dano ? ('Dano: ' + item.dano + ' · Preço CS: $' + item.preco) : 'Skin 3D de Parede de Gel';
    const ds = document.createElement('p'); ds.style.cssText = 'font-size:16px;margin:8px 0 12px'; ds.textContent = item.desc;
    const eqB = document.createElement('button'); eqB.className = 'b2 ' + (isEq?'':'pri'); eqB.textContent = isEq ? '✔ EQUIPADO' : 'EQUIPAR ITEM';
    eqB.onclick = () => { if(arsTab === 'armas') eqArma = item; else eqGelo = item; toast(item.n + ' equipado!'); abrirArsenal3D(arsTab, arsSel); };
    info.append(nm, stx, ds, eqB); wrap.append(cvA, info);

    const row = document.createElement('div'); row.className = 'arsRow';
    lista.forEach((x, i) => {
      const c = document.createElement('div'); c.className = 'arsCard' + (i===arsSel?' on':'');
      c.textContent = (arsTab==='armas'?'🔫 ':'🧊 ') + x.n;
      c.onclick = () => abrirArsenal3D(arsTab, i); row.appendChild(c);
    });
    popEl.append(xb, h2, tabs, wrap, row);
    setTimeout(() => renderArsModel(item.glb), 40);
  }

  function renderArsModel(url){
    cancelAnimationFrame(arsAnimId); const cvA = E('arsCanvas'); if(!cvA || !window.THREE) return;
    const rA = new THREE.WebGLRenderer({canvas:cvA, antialias:true, alpha:true}); rA.setSize(380, 220, false);
    const sA = new THREE.Scene(); const cA = new THREE.PerspectiveCamera(45, 380/220, 0.1, 50); cA.position.set(0, 0.4, 2.4);
    sA.add(new THREE.HemisphereLight(0xffffff, 0x333333, 1.3));
    const dl = new THREE.DirectionalLight(0xffe6b3, 1.4); dl.position.set(3, 5, 4); sA.add(dl);
    const grp = new THREE.Group(); sA.add(grp);
    if(THREE.GLTFLoader){
      new THREE.GLTFLoader().load(url, g => {
        const m = g.scene; const b = new THREE.Box3().setFromObject(m); const sz = b.getSize(new THREE.Vector3());
        m.scale.multiplyScalar(1.45 / (Math.max(sz.x, sz.y, sz.z) || 1));
        const b2 = new THREE.Box3().setFromObject(m); m.position.sub(b2.getCenter(new THREE.Vector3())); grp.add(m);
      });
    }
    let rotY = 0, dragA = false, lxA = 0;
    cvA.onpointerdown = e => { dragA = true; lxA = e.clientX; };
    cvA.onpointermove = e => { if(dragA){ rotY += (e.clientX - lxA)*0.02; lxA = e.clientX; } };
    cvA.onpointerup = () => { dragA = false; };
    function animA(){ if(!E('arsCanvas')) return; arsAnimId = requestAnimationFrame(animA); if(!dragA) rotY += 0.015; grp.rotation.y = rotY; rA.render(sA, cA); }
    animA();
  }

  setInterval(() => {
    const bArmas = [...document.querySelectorAll('#esq button')].find(b => /Armas/i.test(b.textContent));
    if(bArmas && !bArmas.dataset.fixed){ bArmas.dataset.fixed = '1'; bArmas.removeAttribute('data-pop'); bArmas.onclick = () => abrirArsenal3D('armas', 0); }
  }, 600);

  // 4. Loja CS (15s) + Botão de Gelo + Som das Armas
  const bGelo = document.createElement('button'); bGelo.className = 'cb'; bGelo.id = 'bGelo';
  bGelo.style.cssText = '--s:13vmin;--r:41vmin;--b:15vmin;background:rgba(56,189,248,.3);border:2px solid #38bdf8;color:#fff;font-weight:800;font-size:13px';
  bGelo.textContent = 'GELO'; E('ctl').appendChild(bGelo);

  let csMoney = 500, csGelos = 2;
  function abrirLojaCS(){
    const popEl = E('pop'); popEl.className = 'box wide'; E('veu').className = 'on'; popEl.innerHTML = '';
    const xb = document.createElement('button'); xb.className = 'xb'; xb.textContent = '✕'; xb.onclick = fechar;
    const h2 = document.createElement('h2'); h2.textContent = '🛒 LOJA CS · SALDO: $' + csMoney;
    const grid = document.createElement('div'); grid.className = 'lojaGrid';
    ARMAS_DB.forEach(w => {
      const card = document.createElement('div'); card.className = 'lItem' + (eqArma.id===w.id?' eq':'');
      const t = document.createElement('div'); t.style.cssText = 'font-weight:800;color:#f6b72b'; t.textContent = w.n;
      const b = document.createElement('button'); b.className = 'b2 pri'; b.style.cssText = 'width:100%;margin-top:6px';
      b.textContent = eqArma.id===w.id ? 'EQUIPADA' : ('$' + w.preco);
      b.onclick = () => { if(csMoney >= w.preco){ csMoney -= w.preco; eqArma = w; E('armaHud').textContent = w.n.toUpperCase(); toast('Comprou ' + w.n); abrirLojaCS(); } else toast('Dinheiro insuficiente!'); };
      card.append(t, b); grid.appendChild(card);
    });
    const gCard = document.createElement('div'); gCard.className = 'lItem';
    const gt = document.createElement('div'); gt.style.cssText = 'font-weight:800;color:#38bdf8'; gt.textContent = '🧊 +2 Gelos';
    const gb = document.createElement('button'); gb.className = 'b2 pri'; gb.style.cssText = 'width:100%;margin-top:6px'; gb.textContent = '$300';
    gb.onclick = () => { if(csMoney >= 300){ csMoney -= 300; csGelos += 2; E('geloHud').textContent = '🧊 ' + csGelos; toast('+2 Gelos!'); abrirLojaCS(); } else toast('Dinheiro insuficiente!'); };
    gCard.append(gt, gb); grid.appendChild(gCard); popEl.append(xb, h2, grid);
  }

  E('btnLojaCS').onclick = abrirLojaCS;
  bGelo.addEventListener('pointerdown', e => {
    e.preventDefault(); if(csGelos <= 0){ toast('Sem Parede de Gel!'); return; }
    csGelos--; E('geloHud').textContent = '🧊 ' + csGelos; toast('Parede de Gel colocada (' + eqGelo.n + ')!');
  });

  let prepTimer = null;
  E('comecar').addEventListener('click', () => {
    window._inMatch = true; window.stopLobbyBgm(); csMoney = 500; csGelos = 2;
    E('armaHud').textContent = eqArma.n.toUpperCase(); E('geloHud').textContent = '🧊 ' + csGelos;
    setTimeout(() => {
      E('hudCombate').style.display = 'flex'; E('btnLojaCS').style.display = 'block';
      let sec = 15; clearInterval(prepTimer);
      prepTimer = setInterval(() => {
        if(!window._inMatch){ clearInterval(prepTimer); return; }
        if(sec > 0){ E('av1').textContent = 'COMPRE SUAS ARMAS'; E('av2').textContent = sec + 's'; E('btnLojaCS').textContent = '🛒 LOJA CS ($' + csMoney + ') · ' + sec + 's'; sec--; }
        else { clearInterval(prepTimer); E('av1').textContent = 'SQUAD AVANÇANDO!'; E('av2').textContent = ''; E('btnLojaCS').style.display = 'none'; setTimeout(() => { E('av1').textContent = ''; }, 1500); }
      }, 1000);
    }, 300);
  });

  E('sair').addEventListener('click', () => { window._inMatch = false; clearInterval(prepTimer); E('hudCombate').style.display = 'none'; E('btnLojaCS').style.display = 'none'; window.playLobbyBgm(); });
  E('bF').addEventListener('pointerdown', () => { try { const s = new Audio(eqArma.som); s.volume = 0.85; s.play().catch(()=>{}); } catch(e){} });
})();
