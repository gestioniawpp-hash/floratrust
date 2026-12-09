(function(){
  "use strict";

  var CAT = {
    rosas:"Rosas", verano:"Flores de verano", follajes:"Follajes y verdes", claveles:"Claveles",
    crisantemos:"Crisantemos y pompones", hortensias:"Hortensias", tropicales:"Tropicales y exóticas",
    insumos:"Insumos y agroquímicos", empaque:"Empaque y cajas", logistica:"Logística y cadena de frío"
  };

  var companies = [
    // Fincas
    { id:"f1", name:"Rosas de la Sierra S.A.", type:"finca", location:"Tabacundo, Pichincha", country:"Ecuador", category:"rosas", spec:"Rosas premium (60+ variedades), spray y garden", verified:true, certs:["FlorEcuador","Agrocalidad"],
      reviews:[
        {author:"Bloom Wholesale LLC", role:"Comprador · EE. UU.", stars:5, comment:"Calibre y color impecables. Despacho puntual y documentación completa."},
        {author:"Nordic Flora AB", role:"Comprador · Suecia", stars:5, comment:"Rosas llegaron perfectas, cadena de frío respetada."}
      ] },
    { id:"f2", name:"FlorAndina Farms", type:"finca", location:"Cayambe, Pichincha", country:"Ecuador", category:"verano", spec:"Rosas, gypsophila y flores de verano", verified:true, certs:["FlorEcuador","Rainforest Alliance"],
      reviews:[
        {author:"Tulip & Co B.V.", role:"Comprador · Países Bajos", stars:5, comment:"Flores de verano de excelente apertura y durabilidad."}
      ] },
    { id:"f3", name:"Hacienda La Rosaleda", type:"finca", location:"Latacunga, Cotopaxi", country:"Ecuador", category:"verano", spec:"Alstroemeria, gypsophila y girasoles", verified:true, certs:["Agrocalidad"],
      reviews:[
        {author:"Tulip & Co B.V.", role:"Comprador · Países Bajos", stars:5, comment:"Alstroemeria fresca y constante durante toda la temporada."}
      ] },
    { id:"f4", name:"GreenValley Ecuador", type:"finca", location:"El Quinche, Pichincha", country:"Ecuador", category:"follajes", spec:"Eucalipto, ruscus, leatherleaf y aralia", verified:true, certs:["FlorEcuador"],
      reviews:[
        {author:"Nordic Flora AB", role:"Comprador · Suecia", stars:5, comment:"Follajes de calidad uniforme y empaque muy cuidadoso."}
      ] },
    { id:"f5", name:"Flores del Cotopaxi", type:"finca", location:"Salcedo, Cotopaxi", country:"Ecuador", category:"claveles", spec:"Claveles y mini clavel (dianthus)", verified:true, certs:["Agrocalidad"],
      reviews:[
        {author:"Bloom Wholesale LLC", role:"Comprador · EE. UU.", stars:4, comment:"Claveles de buen tallo y color. Cumplen volúmenes grandes."}
      ] },
    { id:"f6", name:"Ecuador Blooms Cía. Ltda.", type:"finca", location:"Machachi, Pichincha", country:"Ecuador", category:"crisantemos", spec:"Crisantemos, pompones y spider mums", verified:true, certs:["FlorEcuador","Agrocalidad"],
      reviews:[
        {author:"Tulip & Co B.V.", role:"Comprador · Países Bajos", stars:4, comment:"Pompones de muy buena apertura. Buena comunicación."}
      ] },
    { id:"f7", name:"Andina Floral Group", type:"finca", location:"Santo Domingo", country:"Ecuador", category:"tropicales", spec:"Hortensias, heliconias y ginger", verified:true, certs:["Rainforest Alliance"],
      reviews:[
        {author:"Andes Flower Imports", role:"Comprador · EE. UU.", stars:5, comment:"Tropicales exóticas de calidad sobresaliente y trazabilidad completa."}
      ] },
    { id:"f8", name:"Jardines del Cayambe", type:"finca", location:"Cayambe, Pichincha", country:"Ecuador", category:"hortensias", spec:"Hortensias y flores de verano", verified:true, certs:["Agrocalidad"],
      reviews:[
        {author:"Florimex Trading", role:"Comprador · EAU", stars:4, comment:"Hortensias con buena vida en florero. Cumplen lo pactado."}
      ] },
    { id:"f9", name:"Finca Los Alisos", type:"finca", location:"Pedro Moncayo, Pichincha", country:"Ecuador", category:"rosas", spec:"Rosas de exportación", verified:false, certs:[],
      reviews:[] },

    // Proveedores
    { id:"p1", name:"AgroInsumos Andinos", type:"proveedor", location:"Quito, Pichincha", country:"Ecuador", category:"insumos", spec:"Insumos agrícolas y agroquímicos certificados", verified:true, certs:["Agrocalidad"],
      reviews:[
        {author:"Rosas de la Sierra S.A.", role:"Finca · Tabacundo", stars:4, comment:"Insumos con certificado de origen. Buenos precios por volumen."}
      ] },
    { id:"p2", name:"FríoCadena Logística", type:"proveedor", location:"Tababela, Quito", country:"Ecuador", category:"logistica", spec:"Cadena de frío, transporte aéreo y consolidación", verified:true, certs:["ISO 9001","BASC"],
      reviews:[
        {author:"Hacienda La Rosaleda", role:"Finca · Latacunga", stars:5, comment:"Control de temperatura impecable y tracking en tiempo real."}
      ] },
    { id:"p3", name:"Empacor Ecuador", type:"proveedor", location:"Cayambe, Pichincha", country:"Ecuador", category:"empaque", spec:"Cajas de exportación y empaque certificado", verified:true, certs:["ISO 9001"],
      reviews:[
        {author:"FlorAndina Farms", role:"Finca · Cayambe", stars:4, comment:"Cajas resistentes y a medida. Cumplen plazos de entrega."}
      ] },
    { id:"p4", name:"EcoNutrientes S.A.", type:"proveedor", location:"Ambato, Tungurahua", country:"Ecuador", category:"insumos", spec:"Bioinsumos y nutrición vegetal", verified:true, certs:["Agrocalidad"],
      reviews:[
        {author:"Flores del Cotopaxi", role:"Finca · Salcedo", stars:5, comment:"Bioinsumos efectivos y asesoría técnica permanente."}
      ] },

    // Compradores
    { id:"c1", name:"Bloom Wholesale LLC", type:"comprador", location:"Miami, Florida", country:"EE. UU.", category:"rosas", spec:"Importador de rosas premium", verified:true, certs:["Tax ID EE. UU."],
      reviews:[
        {author:"Rosas de la Sierra S.A.", role:"Finca · Tabacundo", stars:5, comment:"Pagos puntuales y pedidos serios. Excelente comunicación."}
      ] },
    { id:"c2", name:"Tulip & Co B.V.", type:"comprador", location:"Ámsterdam", country:"Países Bajos", category:"verano", spec:"Importador de flores de verano", verified:true, certs:["KvK NL"],
      reviews:[
        {author:"Hacienda La Rosaleda", role:"Finca · Latacunga", stars:4, comment:"Buen volumen de compra y pago al día."}
      ] },
    { id:"c3", name:"Nordic Flora AB", type:"comprador", location:"Estocolmo", country:"Suecia", category:"follajes", spec:"Importador de rosas y follajes", verified:true, certs:["VAT SE"],
      reviews:[
        {author:"GreenValley Ecuador", role:"Finca · El Quinche", stars:5, comment:"Comunicación fluida y pago puntual."}
      ] },
    { id:"c4", name:"Florimex Trading", type:"comprador", location:"Dubái", country:"EAU", category:"rosas", spec:"Importador de rosas y flores de verano", verified:false, certs:[],
      reviews:[] },
    { id:"c5", name:"Andes Flower Imports", type:"comprador", location:"Nueva York", country:"EE. UU.", category:"tropicales", spec:"Importador de tropicales y exóticas", verified:true, certs:["Tax ID EE. UU."],
      reviews:[
        {author:"Andina Floral Group", role:"Finca · Santo Domingo", stars:5, comment:"Cumple especificaciones sin sorpresas y paga puntual."}
      ] }
  ];

  try {
    var _saved = localStorage.getItem("floratrust.companies.v1");
    if(_saved){ companies = JSON.parse(_saved); }
  } catch(e){}

  var EMAILS = {
    f1:"ventas@rosasdelasierra.com", f2:"export@florandina.ec", f3:"info@larosaleda.ec",
    f4:"ventas@greenvalley.ec", f5:"contacto@florescotopaxi.com", f6:"export@ecuadorblooms.com",
    f7:"ventas@andinafloral.com", f8:"info@jardinescayambe.ec", f9:"losalisos@flores.ec",
    p1:"ventas@agroinsumosandinos.com", p2:"operaciones@friocadena.com", p3:"ventas@empacor.ec",
    p4:"contacto@econutrientes.com", c1:"buying@bloomwholesale.com", c2:"imports@tulipco.nl",
    c3:"purchasing@nordicflora.se", c4:"trade@florimex.ae", c5:"imports@andesflower.com"
  };

  var TYPE_LABEL = { finca:"Finca", proveedor:"Proveedor", comprador:"Comprador" };

  var NOTE = {
    finca:"Finca / Productor: te pedimos RUC, nombramiento del representante y certificaciones (Agrocalidad, FlorEcuador).",
    proveedor:"Proveedor: te pedimos RUC y certificación de tu servicio (ISO 9001, BASC, Agrocalidad).",
    comprador:"Comprador: te pedimos registro mercantil / Tax ID y referencias bancarias.",
    usuario:"Usuario: solo necesitás tu correo. Cuenta gratis para explorar y calificar."
  };
  var NAME_LABEL = { finca:"Nombre de la empresa", proveedor:"Nombre de la empresa", comprador:"Nombre de la empresa", usuario:"Tu nombre" };
  var SUCCESS_TEXT = {
    finca:"Te vamos a contactar para verificar tus documentos y darte tu sello de empresa verificada.",
    proveedor:"Te vamos a contactar para verificar tus documentos y activar tu perfil de proveedor.",
    comprador:"Te vamos a contactar para verificar tus documentos y activar tu perfil de comprador.",
    usuario:"Tu cuenta quedó creada. Ya podés explorar el directorio y calificar."
  };

  function avg(c){
    if(!c.reviews.length) return 0;
    var s = c.reviews.reduce(function(a,r){ return a + r.stars; }, 0);
    return Math.round((s / c.reviews.length) * 10) / 10;
  }
  function stars(n){
    var f = Math.round(n), out = "";
    for(var i=1;i<=5;i++){ out += (i<=f ? "★" : "☆"); }
    return out;
  }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function find(id){ for(var i=0;i<companies.length;i++){ if(companies[i].id===id) return companies[i]; } return null; }
  function initials(n){ var p = n.replace(/[^\wÁÉÍÓÚáéíóúñÑüÜ\s]/g,"").split(/\s+/).filter(Boolean); return ((p[0]||"")[0]||"") + ((p[1]||"")[0]||""); }

  /* ----- Directory ----- */
  var state = { type:"all", category:"all", query:"" };

  function matches(c){
    if(state.type!=="all" && c.type!==state.type) return false;
    if(state.category!=="all" && c.category!==state.category) return false;
    if(state.query){
      var q = state.query.toLowerCase();
      var hay = (c.name+" "+c.location+" "+c.country+" "+c.spec+" "+TYPE_LABEL[c.type]+" "+(CAT[c.category]||"")).toLowerCase();
      if(hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function render(){
    var list = companies.filter(matches);
    document.getElementById("count").innerHTML = "<strong>" + list.length + "</strong> resultado" + (list.length===1?"":"s") + (state.category!=="all" ? " · " + CAT[state.category] : "");
    document.getElementById("noResults").classList.toggle("show", list.length===0);

    document.getElementById("cards").innerHTML = list.map(function(c){
      var a = avg(c);
      var badge = c.verified
        ? '<span class="verified">✓ Verificada</span>'
        : '<span class="verified pending">● En revisión</span>';
      var certs = (c.certs||[]).map(function(x){ return '<span class="cert">'+esc(x)+'</span>'; }).join("");
      return '<article class="card">' +
        '<div class="card-top">' +
          '<div class="avatar '+c.type+'" aria-hidden="true">'+esc(initials(c.name))+'</div>' +
          '<div>' +
            '<span class="type-tag">'+TYPE_LABEL[c.type]+'</span>' +
            '<h3>'+esc(c.name)+'</h3>' +
            '<div class="loc">'+esc(c.location)+' · '+esc(c.country)+'</div>' +
          '</div>' +
        '</div>' +
        '<p class="spec">'+esc(c.spec)+'</p>' +
        '<div class="badge-row">'+badge+certs+'</div>' +
        '<div class="rating"><span aria-hidden="true">'+stars(a)+'</span>' +
          '<span class="num">'+(a? a.toFixed(1):"—")+'</span>' +
          '<span class="cnt">('+c.reviews.length+')</span>' +
        '</div>' +
        '<button class="btn btn-primary btn-block" data-open="'+c.id+'">Ver y calificar</button>' +
      '</article>';
    }).join("");

    document.querySelectorAll("[data-open]").forEach(function(b){
      b.addEventListener("click", function(){ openCompany(b.getAttribute("data-open")); });
    });
  }

  document.querySelectorAll(".tab").forEach(function(t){
    t.addEventListener("click", function(){
      state.type = t.getAttribute("data-type");
      document.querySelectorAll(".tab").forEach(function(x){ x.setAttribute("aria-pressed", x===t ? "true":"false"); });
      render();
    });
  });
  document.getElementById("catSelect").addEventListener("change", function(){ state.category = this.value; render(); });
  document.getElementById("searchInput").addEventListener("input", function(){ state.query = this.value.trim(); render(); });
  document.getElementById("searchForm").addEventListener("submit", function(e){
    e.preventDefault();
    state.query = document.getElementById("searchInput").value.trim();
    render();
    document.getElementById("directorio").scrollIntoView({behavior:"smooth"});
  });

  /* ----- Company dialog ----- */
  var companyDialog = document.getElementById("companyDialog");
  var currentId = null;
  function openCompany(id){
    var c = find(id); if(!c) return;
    currentId = id;
    document.getElementById("companyTitle").textContent = c.name;
    var email = EMAILS[c.id] || "hola@floratrust.ec";
    document.getElementById("contactBtn").href = "mailto:" + email + "?subject=" + encodeURIComponent("Contacto desde Flora Trust Ecuador");
    document.getElementById("companySub").innerHTML =
      (c.verified ? '<span class="verified">✓ Verificada</span> ' : '<span class="verified pending">● En revisión</span> ') +
      esc(c.location + " · " + c.country + " — " + c.spec + " · " + email);
    var list = document.getElementById("reviews");
    if(!c.reviews.length){
      list.innerHTML = '<div class="empty">Todavía no tiene reseñas. Sé la primera contraparte en calificar.</div>';
    } else {
      list.innerHTML = c.reviews.slice().reverse().map(function(r){
        return '<div class="review">' +
          '<div class="r-head"><span class="r-author">'+esc(r.author)+'</span><span class="r-role">'+esc(r.role)+'</span></div>' +
          '<span class="r-stars" aria-label="'+r.stars+' de 5">'+stars(r.stars)+'</span>' +
          '<p>'+esc(r.comment)+'</p>' +
        '</div>';
      }).join("");
    }
    companyDialog.showModal();
  }

  /* ----- Rate dialog ----- */
  var rateDialog = document.getElementById("rateDialog");
  var rateStars = 0;

  function buildStars(){
    var wrap = document.getElementById("starInput");
    wrap.innerHTML = "";
    for(var i=1;i<=5;i++){
      (function(n){
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", n + " de 5 estrellas");
        b.textContent = "★";
        b.addEventListener("click", function(){ setStars(n); });
        wrap.appendChild(b);
      })(i);
    }
    setStars(0);
  }
  function setStars(n){
    rateStars = n;
    var btns = document.getElementById("starInput").querySelectorAll("button");
    btns.forEach(function(b,idx){ b.classList.toggle("on", idx < n); });
    document.getElementById("starHint").textContent = n ? (n + " de 5") : "Tocá las estrellas para calificar";
  }

  document.getElementById("rateFromCompany").addEventListener("click", function(){
    companyDialog.close();
    openRate(currentId);
  });

  function openRate(id){
    var c = find(id); if(!c) return;
    currentId = id;
    var you = c.type === "comprador" ? "finca / proveedor" : "comprador";
    document.getElementById("rateTitle").textContent = "Calificar a " + c.name;
    document.getElementById("rateSub").textContent = "Calificás como " + you + ". Elegí las estrellas y contanos tu experiencia.";
    document.getElementById("rateComment").value = "";
    buildStars();
    rateDialog.showModal();
  }

  document.getElementById("rateForm").addEventListener("submit", function(e){
    e.preventDefault();
    if(!rateStars){ toast("Elegí una cantidad de estrellas"); return; }
    var c = find(currentId);
    c.reviews.push({
      author:"Tu empresa",
      role: c.type === "comprador" ? "Finca / proveedor" : "Comprador",
      stars: rateStars,
      comment: document.getElementById("rateComment").value.trim() || "Sin comentario."
    });
    try { localStorage.setItem("floratrust.companies.v1", JSON.stringify(companies)); } catch(e){}
    rateDialog.close();
    render();
    toast("✓ Calificación publicada. El promedio se actualizó.");
  });

  /* ----- Verify dialog ----- */
  var verifyDialog = document.getElementById("verifyDialog");
  var role = "finca";

  function setRole(r){
    role = r;
    document.querySelectorAll(".role-btn").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-role")===r ? "true":"false");
    });
    document.getElementById("roleNote").textContent = NOTE[r];
    document.getElementById("verifyNameLabel").textContent = NAME_LABEL[r];
    document.getElementById("verifyName").placeholder = r==="usuario" ? "Tu nombre y apellido" : "Nombre legal";
  }

  function openRegister(r){
    document.getElementById("verifyForm").reset();
    setRole(r || "finca");
    document.getElementById("verifyForm").style.display = "";
    document.getElementById("verifySuccess").classList.remove("show");
    verifyDialog.showModal();
  }

  document.querySelectorAll(".role-btn").forEach(function(b){
    b.addEventListener("click", function(){ setRole(b.getAttribute("data-role")); });
  });
  document.querySelectorAll("[data-reg]").forEach(function(b){
    b.addEventListener("click", function(){ openRegister(b.getAttribute("data-reg")); });
  });
  document.getElementById("verifyBtn").addEventListener("click", function(){ openRegister("finca"); });

  document.getElementById("verifyForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("verifySuccessText").textContent = SUCCESS_TEXT[role];
    document.getElementById("verifyForm").style.display = "none";
    document.getElementById("verifySuccess").classList.add("show");
  });
  document.getElementById("verifyAgain").addEventListener("click", function(){
    document.getElementById("verifyForm").style.display = "";
    document.getElementById("verifySuccess").classList.remove("show");
  });

  /* ----- Shared dialog plumbing ----- */
  document.querySelectorAll("[data-close]").forEach(function(b){
    b.addEventListener("click", function(){ b.closest("dialog").close(); });
  });
  [companyDialog, rateDialog, verifyDialog].forEach(function(d){
    d.addEventListener("click", function(e){ if(e.target === d) d.close(); });
  });

  /* ----- Toast ----- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 2600);
  }

  /* ----- Init ----- */
  setRole("finca");
  render();
})();
