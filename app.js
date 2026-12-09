(function(){
  "use strict";

  var companies = [
    { id:"f1", name:"Rosas de la Sierra S.A.", type:"finca", location:"Tabacundo", country:"Ecuador", verified:true,
      reviews:[
        {author:"Bloom Wholesale LLC", role:"Comprador · EE. UU.", stars:5, comment:"Calibre y color impecables. Despacho puntual."},
        {author:"Nordic Flora AB", role:"Comprador · Suecia", stars:5, comment:"Rosas llegaron perfectas, cadena de frío impecable."}
      ] },
    { id:"f2", name:"FlorAndina Farms", type:"finca", location:"Cayambe", country:"Ecuador", verified:true,
      reviews:[
        {author:"Tulip & Co B.V.", role:"Comprador · Países Bajos", stars:5, comment:"Flores de verano de excelente apertura."}
      ] },
    { id:"f3", name:"Hacienda La Rosaleda", type:"finca", location:"Latacunga", country:"Ecuador", verified:true,
      reviews:[
        {author:"Tulip & Co B.V.", role:"Comprador · Países Bajos", stars:5, comment:"Alstroemeria fresca y duradera."}
      ] },
    { id:"f4", name:"GreenValley Ecuador", type:"finca", location:"El Quinche", country:"Ecuador", verified:true,
      reviews:[
        {author:"Nordic Flora AB", role:"Comprador · Suecia", stars:5, comment:"Follajes de calidad constante."}
      ] },
    { id:"f5", name:"Finca Los Alisos", type:"finca", location:"Pedro Moncayo", country:"Ecuador", verified:false,
      reviews:[] },
    { id:"p1", name:"AgroInsumos Andinos", type:"proveedor", location:"Quito", country:"Ecuador", verified:true,
      reviews:[
        {author:"Rosas de la Sierra S.A.", role:"Finca · Tabacundo", stars:4, comment:"Insumos con certificado de origen. Buenos precios."}
      ] },
    { id:"p2", name:"FríoCadena Logística", type:"proveedor", location:"Tababela, Quito", country:"Ecuador", verified:true,
      reviews:[
        {author:"Hacienda La Rosaleda", role:"Finca · Latacunga", stars:5, comment:"Control de temperatura impecable."}
      ] },
    { id:"p3", name:"Empacor Ecuador", type:"proveedor", location:"Cayambe", country:"Ecuador", verified:true,
      reviews:[
        {author:"FlorAndina Farms", role:"Finca · Cayambe", stars:4, comment:"Cajas resistentes y a medida."}
      ] },
    { id:"c1", name:"Bloom Wholesale LLC", type:"comprador", location:"Miami", country:"EE. UU.", verified:true,
      reviews:[
        {author:"Rosas de la Sierra S.A.", role:"Finca · Tabacundo", stars:5, comment:"Pagos puntuales y pedidos serios."}
      ] },
    { id:"c2", name:"Tulip & Co B.V.", type:"comprador", location:"Ámsterdam", country:"Países Bajos", verified:true,
      reviews:[
        {author:"Hacienda La Rosaleda", role:"Finca · Latacunga", stars:4, comment:"Buen volumen, paga al día."}
      ] },
    { id:"c3", name:"Nordic Flora AB", type:"comprador", location:"Estocolmo", country:"Suecia", verified:true,
      reviews:[
        {author:"GreenValley Ecuador", role:"Finca · El Quinche", stars:5, comment:"Comunicación fluida, pago puntual."}
      ] },
    { id:"c4", name:"Atlas Flowers Trading", type:"comprador", location:"Dubái", country:"EAU", verified:false,
      reviews:[] }
  ];

  var TYPE_LABEL = { finca:"Finca", proveedor:"Proveedor", comprador:"Comprador" };

  var NOTE = {
    finca:"Te vamos a pedir: RUC, nombramiento del representante y certificaciones (Agrocalidad, FlorEcuador).",
    comprador:"Te vamos a pedir: registro mercantil / Tax ID y referencias bancarias."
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
  var state = { type:"all", query:"" };

  function matches(c){
    if(state.type!=="all" && c.type!==state.type) return false;
    if(state.query){
      var q = state.query.toLowerCase();
      var hay = (c.name+" "+c.location+" "+c.country+" "+TYPE_LABEL[c.type]).toLowerCase();
      if(hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function render(){
    var list = companies.filter(matches);
    document.getElementById("count").innerHTML = "<strong>" + list.length + "</strong> resultado" + (list.length===1?"":"s");
    document.getElementById("noResults").classList.toggle("show", list.length===0);

    document.getElementById("cards").innerHTML = list.map(function(c){
      var a = avg(c);
      var badge = c.verified
        ? '<span class="verified">✓ Verificada</span>'
        : '<span class="verified pending">● En revisión</span>';
      return '<article class="card">' +
        '<div class="card-top">' +
          '<div class="avatar '+c.type+'" aria-hidden="true">'+esc(initials(c.name))+'</div>' +
          '<div>' +
            '<span class="type-tag">'+TYPE_LABEL[c.type]+'</span>' +
            '<h3>'+esc(c.name)+'</h3>' +
            '<div class="loc">'+esc(c.location)+' · '+esc(c.country)+'</div>' +
          '</div>' +
        '</div>' +
        badge +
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
    document.getElementById("companySub").innerHTML =
      (c.verified ? '<span class="verified">✓ Verificada</span> ' : '<span class="verified pending">● En revisión</span> ') +
      esc(c.location + " · " + c.country);
    var list = document.getElementById("reviews");
    if(!c.reviews.length){
      list.innerHTML = '<div class="empty">Todavía no tiene reseñas. Sé la primera persona en calificar.</div>';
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
    document.getElementById("rateSub").textContent = "Calificás como " + you + ". Es simple: elegí las estrellas y contanos.";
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
    rateDialog.close();
    render();
    toast("✓ Calificación publicada. El promedio se actualizó.");
  });

  /* ----- Verify dialog ----- */
  var verifyDialog = document.getElementById("verifyDialog");
  var role = "finca";

  function setRole(r){
    role = r;
    document.getElementById("roleFinca").setAttribute("aria-pressed", r==="finca" ? "true":"false");
    document.getElementById("roleComprador").setAttribute("aria-pressed", r==="comprador" ? "true":"false");
    document.getElementById("roleNote").textContent = NOTE[r];
  }
  document.getElementById("roleFinca").addEventListener("click", function(){ setRole("finca"); });
  document.getElementById("roleComprador").addEventListener("click", function(){ setRole("comprador"); });

  document.getElementById("verifyBtn").addEventListener("click", function(){
    document.getElementById("verifyForm").reset();
    setRole("finca");
    document.getElementById("verifyForm").style.display = "";
    document.getElementById("verifySuccess").classList.remove("show");
    verifyDialog.showModal();
  });

  document.getElementById("verifyForm").addEventListener("submit", function(e){
    e.preventDefault();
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
