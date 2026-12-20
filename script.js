const $ = (s) => document.querySelector(s);
      const THEME_KEY = "a11-theme";
      const root = document.documentElement;
      function currentTheme() {
        const saved = root.dataset.theme;
        if (saved) return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }
      function updateThemeButton() {
        const button = $("#themeToggle");
        if (!button) return;
        const dark = currentTheme() === "dark";
        button.textContent = dark ? "☀️" : "🌙";
        button.setAttribute(
          "aria-label",
          dark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي",
        );
        button.title = dark
          ? "التبديل إلى الوضع النهاري"
          : "التبديل إلى الوضع الليلي";
      }
      function toggleTheme() {
        const next = currentTheme() === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
        updateThemeButton();
      }
      try {
        const savedTheme = localStorage.getItem(THEME_KEY);
        if (savedTheme === "dark" || savedTheme === "light") {
          root.dataset.theme = savedTheme;
        }
      } catch (e) {}
      updateThemeButton();
      const sh = (a) => {
        a = a.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = (Math.random() * (i + 1)) | 0;
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      };
      const pick = (a) => a[(Math.random() * a.length) | 0];
      let S = { xp: 0, best: 0, m: {}, wrong: [] };
      try {
        const d = JSON.parse(localStorage.getItem("a11"));
        if (d) S = Object.assign(S, d);
      } catch (e) {}
      const save = () => {
        try {
          localStorage.setItem("a11", JSON.stringify(S));
        } catch (e) {}
      };

      const T = {
        ser: [
          "SER / ESTAR",
          "🪪",
          "<b>SER:</b> أصل، مهنة، صفات، اسم/صفة (Soy de Egipto. Ella es profesora.)<br><b>ESTAR:</b> أماكن، مشاعر وحالة (Estoy en casa. Estoy cansado.)<br>soy, eres, es, somos, sois, son | estoy, estás, está, estamos, estáis, están",
        ],
        tener: [
          "TENER / LLAMARSE",
          "🏷️",
          "<b>TENER</b> = يمتلك + السن + الجوع والبرد (Tengo hambre. Tiene 23 años.)<br>tengo, tienes, tiene, tenemos, tenéis, tienen<br><b>LLAMARSE:</b> me llamo, te llamas, se llama, nos llamamos, os llamáis, se llaman",
        ],
        hay: [
          "HAY",
          "📍",
          "<b>HAY</b> = يوجد، ومبيتغيرش للمفرد والجمع.<br>بعده: un/una/unos/unas/رقم/mucho (مش el/la).<br>Hay un libro. No hay clase. ¿Hay un banco aquí?",
        ],
        muy: [
          "MUY / MUCHO",
          "💪",
          "<b>muy</b> + صفة (ثابت): muy simpática<br><b>mucho</b> مع الفعل أو الاسم، وبيتغير: mucho/mucha/muchos/muchas",
        ],
        comp: [
          "المقارنة",
          "⚖️",
          "más/menos + صفة + <b>que</b><br>tan + صفة + <b>como</b><br>el/la/los/las + más/menos + صفة + <b>de</b> (التفضيل)",
        ],
        pres: [
          "المضارع المنتظم",
          "🔧",
          "شيل ar/er/ir وحط النهاية:<br>yo -o | tú -as/-es | él -a/-e | nosotros -amos/-emos/-imos | vosotros -áis/-éis/-ís | ellos -an/-en",
        ],
        porpara: [
          "POR / PARA / PORQUE",
          "🎯",
          "<b>¿Por qué?</b> سؤال (منفصل)<br><b>porque</b> + فعل مصرّف (لأن)<br><b>por</b> = بسبب، مدة، مقابل<br><b>para</b> = هدف + اسم أو infinitivo",
        ],
        qc: [
          "QUÉ / CUÁL / SÉ / QUIERO",
          "❓",
          "<b>Qué</b> = عام وقبل اسم | <b>Cuál</b> = اختيار<br><b>Sé</b> + infinitivo = أعرف | <b>Quiero</b> + infinitivo = أريد",
        ],
        comida: [
          "الأكل",
          "🍕",
          "كروت الأكل والمشروبات والفواكه. لاحظ el/la/los/las.<br>Me gusta + أكل | Quiero + أكل",
        ],
      };
      // [topic, question, correct, wrongs, explanation]
      const Q = [
        ["ser", "Ella ___ profesora.", "es", ["está", "tiene"], "المهنة → SER"],
        [
          "ser",
          "Nosotros ___ en el aeropuerto.",
          "estamos",
          ["somos", "hay"],
          "المكان → ESTAR",
        ],
        [
          "ser",
          "Yo ___ cansada hoy.",
          "estoy",
          ["soy", "tengo"],
          "الحالة → ESTAR",
        ],
        [
          "ser",
          "Ellos ___ de España.",
          "son",
          ["están", "tienen"],
          "الأصل → SER",
        ],
        ["ser", "Mi casa ___ grande.", "es", ["está", "hay"], "الصفات → SER"],
        [
          "ser",
          "¿Dónde ___ el baño?",
          "está",
          ["es", "hay"],
          "مكان حاجة معروفة → ESTAR",
        ],
        [
          "ser",
          "Mis libros ___ en la mesa.",
          "están",
          ["son", "hay"],
          "المكان → ESTAR",
        ],
        [
          "ser",
          "El café ___ caliente.",
          "está",
          ["es", "hay"],
          "حالة وقتية → ESTAR",
        ],
        [
          "ser",
          "Nosotras ___ estudiantes de español.",
          "somos",
          ["estamos", "tenemos"],
          "اسم/مهنة → SER",
        ],
        [
          "tener",
          "Mi hermano ___ quince años.",
          "tiene",
          ["es", "está"],
          "السن → TENER",
        ],
        ["tener", "Yo ___ hambre.", "tengo", ["soy", "estoy"], "الجوع → TENER"],
        [
          "tener",
          "Vosotros ___ muchos amigos.",
          "tenéis",
          ["sois", "estáis"],
          "vosotros → tenéis",
        ],
        [
          "tener",
          "¿Cómo ___ tú?",
          "te llamas",
          ["me llamo", "se llama"],
          "tú → te llamas",
        ],
        [
          "tener",
          "Nosotros ___ Ali y Omar.",
          "nos llamamos",
          ["se llaman", "me llamo"],
          "nosotros → nos llamamos",
        ],
        [
          "tener",
          "Él ___ Omar.",
          "se llama",
          ["me llamo", "te llamas"],
          "él → se llama",
        ],
        [
          "tener",
          "Ellas ___ dos hermanos.",
          "tienen",
          ["son", "están"],
          "ellas → tienen",
        ],
        [
          "hay",
          "En mi clase ___ veinte estudiantes.",
          "hay",
          ["es", "está"],
          "وجود شيء بدون تحديد → HAY",
        ],
        [
          "hay",
          "Hay ___ libro en la mesa.",
          "un",
          ["el", "la"],
          "بعد hay: un/una وليس el/la",
        ],
        ["hay", "No ___ clase hoy.", "hay", ["es", "está"], "النفي: no hay"],
        [
          "hay",
          "¿Cuántos estudiantes ___ en la clase?",
          "hay",
          ["son", "están"],
          "السؤال عن العدد → hay",
        ],
        [
          "hay",
          "En el parque ___ muchos niños.",
          "hay",
          ["están", "son"],
          "hay للمفرد والجمع",
        ],
        [
          "muy",
          "Ana es ___ simpática.",
          "muy",
          ["mucho", "muchas"],
          "muy مع الصفة",
        ],
        [
          "muy",
          "Tengo ___ amigos.",
          "muchos",
          ["muy", "mucho"],
          "mucho مع الاسم ويتغير",
        ],
        ["muy", "Yo como ___.", "mucho", ["muy", "muchos"], "mucho مع الفعل"],
        [
          "muy",
          "Bebo ___ agua.",
          "mucha",
          ["mucho", "muy"],
          "agua مؤنث → mucha",
        ],
        [
          "muy",
          "Mi casa es ___ bonita.",
          "muy",
          ["mucho", "muchas"],
          "muy مع الصفة",
        ],
        [
          "comp",
          "Ana es ___ alta que Laura.",
          "más",
          ["tan", "muy"],
          "más ... que",
        ],
        [
          "comp",
          "Ana es tan alta ___ Laura.",
          "como",
          ["que", "de"],
          "tan ... como",
        ],
        [
          "comp",
          "Ana es la más alta ___ la clase.",
          "de",
          ["que", "como"],
          "التفضيل → de",
        ],
        [
          "comp",
          "Este libro es el ___ caro de la tienda. (الأقل)",
          "menos",
          ["más", "tan"],
          "menos = أقل",
        ],
        [
          "comp",
          "Mi casa es menos grande ___ tu casa.",
          "que",
          ["como", "de"],
          "más/menos ... que",
        ],
        [
          "porpara",
          "Estudio ___ tengo un examen.",
          "porque",
          ["para", "por"],
          "بعده فعل مصرّف → porque",
        ],
        [
          "porpara",
          "Trabajo ___ ganar dinero.",
          "para",
          ["por", "porque"],
          "infinitivo → para",
        ],
        [
          "porpara",
          "Gracias ___ tu ayuda.",
          "por",
          ["para", "porque"],
          "شكراً على → por",
        ],
        [
          "porpara",
          "¿___ llegas tarde?",
          "Por qué",
          ["Porque", "Para"],
          "السؤال → Por qué",
        ],
        [
          "porpara",
          "Pago diez euros ___ el libro.",
          "por",
          ["para", "porque"],
          "مقابل → por",
        ],
        [
          "porpara",
          "Estudio ___ dos horas.",
          "por",
          ["para", "porque"],
          "مدة → por",
        ],
        [
          "porpara",
          "No corro hoy ___ la lluvia.",
          "por",
          ["para", "porque"],
          "بسبب + اسم → por",
        ],
        [
          "porpara",
          "Mi hermano estudia ___ ser médico.",
          "para",
          ["por", "porque"],
          "هدف → para",
        ],
        [
          "qc",
          "¿___ es tu número de teléfono?",
          "Cuál",
          ["Qué", "Cuántos"],
          "Cuál = اختيار/معلومة محددة",
        ],
        ["qc", "¿___ estudias?", "Qué", ["Cuál", "Quién"], "Qué = عام"],
        [
          "qc",
          "¿___ libro quieres?",
          "Qué",
          ["Cuál", "Cuáles"],
          "Qué قبل الاسم",
        ],
        [
          "qc",
          "¿___ prefieres: el rojo o el azul?",
          "Cuál",
          ["Qué", "Por qué"],
          "اختيار بين خيارات → Cuál",
        ],
        [
          "qc",
          "___ hablar español. (أعرف)",
          "Sé",
          ["Soy", "Hay"],
          "saber → sé",
        ],
        [
          "qc",
          "___ viajar a España. (أريد)",
          "Quiero",
          ["Sé", "Quieres"],
          "querer → quiero",
        ],
        [
          "qc",
          "Quiero ___.",
          "trabajar",
          ["trabajo", "trabaja"],
          "بعد quiero: infinitivo",
        ],
      ];
      const V = [
        ["hablar", "يتحدث"],
        ["trabajar", "يعمل"],
        ["estudiar", "يدرس"],
        ["cantar", "يغني"],
        ["bailar", "يرقص"],
        ["caminar", "يمشي"],
        ["cocinar", "يطبخ"],
        ["comprar", "يشتري"],
        ["viajar", "يسافر"],
        ["escuchar", "يستمع"],
        ["mirar", "ينظر"],
        ["necesitar", "يحتاج"],
        ["comer", "يأكل"],
        ["beber", "يشرب"],
        ["leer", "يقرأ"],
        ["aprender", "يتعلم"],
        ["correr", "يجري"],
        ["vender", "يبيع"],
        ["vivir", "يعيش"],
        ["escribir", "يكتب"],
        ["abrir", "يفتح"],
        ["recibir", "يستقبل"],
        ["compartir", "يشارك"],
        ["decidir", "يقرر"],
      ];
      const E = {
        ar: ["o", "as", "a", "amos", "áis", "an"],
        er: ["o", "es", "e", "emos", "éis", "en"],
        ir: ["o", "es", "e", "imos", "ís", "en"],
      };
      const P = [
        ["Yo", 0],
        ["Tú", 1],
        ["Él", 2],
        ["Ella", 2],
        ["Usted", 2],
        ["Nosotros", 3],
        ["Vosotros", 4],
        ["Ellos", 5],
        ["Ellas", 5],
        ["Ustedes", 5],
      ];
      const conj = (v, i) => {
        const g = v.slice(-2);
        return v.slice(0, -2) + E[g][i];
      };
      function genPres() {
        const [v, ar] = pick(V),
          [p, i] = pick(P),
          c = conj(v, i);
        const w = sh([0, 1, 2, 3, 4, 5].filter((k) => conj(v, k) !== c)).map(
          (k) => conj(v, k),
        );
        const ws = [...new Set(w)].slice(0, 2);
        return {
          t: "pres",
          q: `${p} ___ (${v})`,
          c,
          w: ws,
          e: `${p} → النهاية -${E[v.slice(-2)][i]} (${v} = ${ar})`,
        };
      }
      const F = [
        ["la carne", "اللحمة"],
        ["el pollo", "الفراخ"],
        ["el pescado", "السمك"],
        ["la pizza", "البيتزا"],
        ["la pasta", "المكرونة"],
        ["el arroz", "الأرز"],
        ["la hamburguesa", "الهمبورجر"],
        ["el sándwich", "الساندوتش"],
        ["la sopa", "الشوربة"],
        ["la ensalada", "السلطة"],
        ["las patatas fritas", "فرايز"],
        ["los huevos", "البيض"],
        ["el pan", "العيش"],
        ["el queso", "الجبن"],
        ["la manzana", "التفاح"],
        ["el plátano", "الموز"],
        ["la naranja", "البرتقال"],
        ["la fresa", "الفراولة"],
        ["el tomate", "الطماطم"],
        ["la patata", "البطاطس"],
        ["la zanahoria", "الجزر"],
        ["la cebolla", "البصل"],
        ["el zumo", "العصير"],
        ["la leche", "اللبن"],
        ["el té", "الشاي"],
        ["el café", "القهوة"],
        ["la limonada", "الليمون"],
        ["la gaseosa", "المشروب الغازي"],
        ["el helado", "الآيس كريم"],
        ["el pastel", "الكيك"],
        ["el chocolate", "الشوكولاتة"],
        ["las galletas", "البسكويت"],
      ];
      function genFood() {
        const [es, ar] = pick(F),
          r = Math.random() < 0.5;
        const o = sh(F.filter((x) => x[0] !== es)).slice(0, 3);
        return r
          ? {
              t: "comida",
              q: `<span class="ar">ازاي تقول «${ar}» بالإسباني؟</span>`,
              c: es,
              w: o.map((x) => x[0]),
              e: `${es} = ${ar}`,
            }
          : {
              t: "comida",
              q: es,
              c: ar,
              w: o.map((x) => x[1]),
              e: `${es} = ${ar}`,
              rtl: 1,
            };
      }
      const st = (a) => ({ t: a[0], q: a[1], c: a[2], w: a[3], e: a[4] });
      function pool(t, n) {
        let out = [];
        if (t === "pres") while (out.length < n) out.push(genPres());
        else if (t === "comida") while (out.length < n) out.push(genFood());
        else if (t === "mix") {
          const k = Object.keys(T);
          for (let i = 0; i < n; i++) {
            const x = pick(k);
            out.push(
              x === "pres"
                ? genPres()
                : x === "comida"
                  ? genFood()
                  : st(pick(Q.filter((q) => q[0] === x))),
            );
          }
        } else
          out = sh(Q.filter((q) => q[0] === t))
            .slice(0, n)
            .map(st);
        return out;
      }
      let G = null;
      function home() {
        const tot = Object.values(S.m).reduce((a, b) => a + b, 0);
        $("#app").innerHTML = `<h1>¡Vamos! 🇪🇸</h1>
    <h5>Reseña escrita por profesora Ruqaya</h5>
          
          <p class="sub">لعبة عشان نحفظ قواعد الإسباني A1.1 · كل جولة 10 أسئلة وعندك 3 قلوب</p>
 <div class="stats"><div class="stat">⭐ ${S.xp}<small>نقاط</small></div><div class="stat">🔥 ${S.best}<small>أفضل سلسلة</small></div><div class="stat">✅ ${tot}<small>إجابات صح</small></div></div>
 <button class="btn" onclick="start('mix')">🎲 تحدي شامل</button>
 <button class="btn" style="background:var(--pr2);color:#2a2420" onclick="blocks()">🧱 ركّب الجملة بالمكعبات</button>
 <div class="row"><button class="btn alt" onclick="cards()">🃏 كروت الأكل</button><button class="btn alt" onclick="start('wrong')">🔁 راجع أخطاءك (${S.wrong.length})</button></div>
 <h3>اختار موضوع</h3><div class="grid">${Object.entries(T)
   .map(
     ([k, v]) =>
       `<button class="tc" onclick="topic('${k}')"><b>${v[1]} ${v[0]}</b><small>${S.m[k] || 0} صح</small><div class="bar"><i style="width:${Math.min(100, (S.m[k] || 0) * 5)}%"></i></div></button>`,
   )
   .join("")}</div>`;
      }
      function topic(k) {
        $("#app").innerHTML =
          `<h2>${T[k][1]} ${T[k][0]}</h2><div class="rule">${T[k][2]}</div><button class="btn" onclick="start('${k}')">ابدأ الجولة ▶</button><button class="btn alt" onclick="home()">رجوع</button>`;
      }
      function start(t) {
        let qs;
        if (t === "wrong") {
          if (!S.wrong.length) {
            alert;
            return;
          }
          qs = sh(S.wrong).slice(0, 10);
        } else qs = pool(t, 10);
        G = { qs, i: 0, h: 3, s: 0, k: 0, t, xp: 0 };
        show();
      }
      function show() {
        if (G.h <= 0 || G.i >= G.qs.length) return end();
        const q = G.qs[G.i],
          o = sh([q.c, ...q.w]);
        $("#app").innerHTML =
          `<div class="top"><button class="btn alt" style="width:auto;margin:0;padding:6px 12px" onclick="home()">✕</button><div class="bar"><i style="width:${G.i * 10}%"></i></div><span>${"❤️".repeat(G.h)}</span></div>
 <div class="q ${q.rtl ? "ar" : ""}">${q.q}</div><div id="o">${o.map((x) => `<button class="opt" ${q.rtl ? 'style="direction:rtl;text-align:right"' : ""} data-v="${x.replace(/"/g, "&quot;")}">${x}</button>`).join("")}</div><div id="f"></div>`;
        document
          .querySelectorAll(".opt")
          .forEach((b) => (b.onclick = () => ans(b, q)));
      }
      function ans(b, q) {
        const ok = b.dataset.v === q.c;
        document.querySelectorAll(".opt").forEach((x) => {
          x.disabled = true;
          if (x.dataset.v === q.c) x.classList.add("ok");
        });
        if (ok) {
          G.s++;
          G.k++;
          const g = 10 + Math.min(G.k, 5) * 2;
          G.xp += g;
          S.xp += g;
          S.m[q.t] = (S.m[q.t] || 0) + 1;
          S.best = Math.max(S.best, G.k);
          S.wrong = S.wrong.filter((w) => w.q !== q.q);
        } else {
          b.classList.add("no");
          G.h--;
          G.k = 0;
          if (!S.wrong.some((w) => w.q === q.q)) S.wrong.push(q);
          S.wrong = S.wrong.slice(-30);
        }
        save();
        $("#f").innerHTML =
          `<div class="fb">${ok ? "✅ برافو! " + (G.k > 1 ? `🔥 ${G.k} ورا بعض` : "") : "❌ غلط"}<br>💡 ${q.e}</div><button class="btn" onclick="G.i++;show()">التالي ◀</button>`;
      }
      function end() {
        const win = G.h > 0,
          stars = G.s >= 9 ? 3 : G.s >= 6 ? 2 : G.s >= 3 ? 1 : 0;
        $("#app").innerHTML =
          `<div class="center"><div class="big">${win ? "🎉" : "💔"}</div><h2>${win ? "خلصت الجولة!" : "القلوب خلصت"}</h2><div class="big">${"⭐".repeat(stars) || "—"}</div><p>صح ${G.s} من ${G.qs.length} · +${G.xp} نقطة</p></div>
 <button class="btn" onclick="start('${G.t}')">جولة تانية</button><button class="btn alt" onclick="home()">القائمة الرئيسية</button>`;
      }
      let C = null;
      function cards() {
        C = { l: sh(F), i: 0, f: 0 };
        card();
      }
      function card() {
        const [es, ar] = C.l[C.i % C.l.length];
        $("#app").innerHTML =
          `<div class="top"><button class="btn alt" style="width:auto;margin:0;padding:6px 12px" onclick="home()">✕</button><span>${(C.i % C.l.length) + 1} / ${C.l.length}</span></div>
 <div class="flip" onclick="C.f=!C.f;card()">${C.f ? `<span dir="rtl">${ar}</span><small>اضغط للقلب</small>` : `<span dir="ltr">${es}</span><small>اضغط عشان تشوف المعنى</small>`}</div>
 <div class="row"><button class="btn alt" onclick="say('${es}')">🔊 نطق</button><button class="btn" onclick="C.i++;C.f=0;card()">التالية ◀</button></div>`;
      }
      function say(t) {
        try {
          const u = new SpeechSynthesisUtterance(t);
          u.lang = "es-ES";
          speechSynthesis.cancel();
          speechSynthesis.speak(u);
        } catch (e) {}
      }
      const SN = [
        ["Soy de Egipto", "أنا من مصر", "ser", "الأصل → SER"],
        ["Ella es profesora", "هي مدرّسة", "ser", "المهنة → SER"],
        ["Estoy en casa", "أنا في البيت", "ser", "المكان → ESTAR"],
        ["Ana está triste", "آنا حزينة", "ser", "المشاعر → ESTAR"],
        ["Mi casa es muy grande", "بيتي كبير جداً", "muy", "muy + صفة"],
        ["Tengo dos hermanos", "عندي أخّين", "tener", "TENER = يمتلك"],
        ["Tengo hambre", "أنا جعان", "tener", "الجوع → TENER"],
        ["Ella tiene veintitrés años", "عندها 23 سنة", "tener", "السن → TENER"],
        ["¿Cómo te llamas?", "اسمك إيه؟", "tener", "tú → te llamas"],
        ["Me llamo Laila", "اسمي ليلى", "tener", "yo → me llamo"],
        [
          "Hay un libro en la mesa",
          "في كتاب على الترابيزة",
          "hay",
          "hay + un/una",
        ],
        ["No hay clase hoy", "مفيش حصة النهارده", "hay", "النفي: no hay"],
        ["¿Hay un banco aquí?", "في بنك هنا؟", "hay", "السؤال: ¿Hay ...?"],
        [
          "Tengo muchos amigos",
          "عندي أصدقاء كتير",
          "muy",
          "mucho مع الاسم ويتغير",
        ],
        [
          "Ana es más alta que Laura",
          "آنا أطول من لورا",
          "comp",
          "más ... que",
        ],
        [
          "Ana es tan alta como Laura",
          "آنا طويلة زي لورا",
          "comp",
          "tan ... como",
        ],
        [
          "Ana es la más alta de la clase",
          "آنا أطول واحدة في الفصل",
          "comp",
          "التفضيل ... de",
        ],
        ["Vivo en El Cairo", "أنا عايش في القاهرة", "pres", "yo → -o"],
        [
          "Nosotros comemos pan",
          "إحنا بناكل عيش",
          "pres",
          "nosotros -er → -emos",
        ],
        [
          "Ellos trabajan en una oficina",
          "هم بيشتغلوا في مكتب",
          "pres",
          "ellos → -an",
        ],
        [
          "Estudio español porque tengo un examen",
          "بدرس إسباني لأن عندي امتحان",
          "porpara",
          "porque + فعل مصرّف",
        ],
        [
          "Trabajo para ganar dinero",
          "بشتغل علشان أكسب فلوس",
          "porpara",
          "para + infinitivo",
        ],
        [
          "Gracias por tu ayuda",
          "شكراً على مساعدتك",
          "porpara",
          "شكراً على → por",
        ],
        [
          "Quiero viajar a España",
          "عايز أسافر إسبانيا",
          "qc",
          "Quiero + infinitivo",
        ],
        ["Sé hablar español", "أعرف أتكلم إسباني", "qc", "Sé + infinitivo"],
        ["Me gusta la pizza", "بحب البيتزا", "comida", "Me gusta + أكل"],
        [
          "No me gusta el pescado",
          "مش بحب السمك",
          "comida",
          "No me gusta + أكل",
        ],
        ["Quiero una hamburguesa", "عايز همبورجر", "comida", "Quiero + أكل"],
      ];
      const DS = [
        "es",
        "está",
        "soy",
        "estoy",
        "muy",
        "mucho",
        "por",
        "para",
        "el",
        "la",
        "un",
        "una",
        "hay",
        "tiene",
        "tengo",
        "porque",
      ];
      let B = null;
      function blocks() {
        B = { l: sh(SN).slice(0, 8), i: 0, h: 3, s: 0, xp: 0 };
        bq();
      }
      function bq() {
        if (B.h <= 0 || B.i >= B.l.length) return bend();
        const w = B.l[B.i][0].split(" "),
          lw = w.map((x) => x.toLowerCase());
        const d = sh(DS.filter((x) => !lw.includes(x))).slice(0, 2);
        B.tiles = sh([...w, ...d]).map((t, k) => ({ t, k }));
        B.a = [];
        B.c = null;
        brender();
      }
      function brender() {
        const [es, ar] = B.l[B.i],
          c = B.c;
        const tl = (k) =>
          `<button class="tile" ${c !== null ? "disabled" : ""} onclick="${"bt(" + k + ")"}">${B.tiles[k].t}</button>`;
        $("#app").innerHTML =
          `<div class="top"><button class="btn alt" style="width:auto;margin:0;padding:6px 12px" onclick="home()">✕</button><div class="bar"><i style="width:${B.i * 12.5}%"></i></div><span>${"❤️".repeat(B.h)}</span></div>
 <p class="sub" style="margin-top:14px">رتّب المكعبات عشان تكتب الجملة بالإسباني:</p>
 <div class="q ar" style="font-size:22px">${ar}</div>
 <div class="ans ${c === null ? "" : c ? "ok" : "no"}">${B.a.map(tl).join("")}</div>
 <div class="bank">${B.tiles.map((x, k) => (B.a.includes(k) ? "" : tl(k))).join("")}</div>
 ${c === null ? `<button class="btn" ${B.a.length ? "" : "disabled"} onclick="bchk()">تحقق ✔</button>` : `<div class="fb">${c ? "✅ برافو!" : "❌ الجملة الصح: <b dir=ltr>" + es + "</b>"}<br>💡 ${B.l[B.i][3]}</div><div class="row"><button class="btn alt" onclick="say('${es}')">🔊</button><button class="btn" onclick="B.i++;bq()">التالي ◀</button></div>`}`;
      }
      function bt(k) {
        if (B.c !== null) return;
        const j = B.a.indexOf(k);
        j < 0 ? B.a.push(k) : B.a.splice(j, 1);
        brender();
      }
      function bchk() {
        const q = B.l[B.i],
          ok = B.a.map((k) => B.tiles[k].t).join(" ") === q[0];
        B.c = ok;
        if (ok) {
          B.s++;
          B.xp += 15;
          S.xp += 15;
          S.m[q[2]] = (S.m[q[2]] || 0) + 1;
        } else B.h--;
        save();
        brender();
      }
      function bend() {
        const win = B.h > 0;
        $("#app").innerHTML =
          `<div class="center"><div class="big">${win ? "🎉" : "💔"}</div><h2>${win ? "خلصت الجولة!" : "القلوب خلصت"}</h2><p>صح ${B.s} من ${B.l.length} · +${B.xp} نقطة</p></div><button class="btn" onclick="blocks()">جولة تانية</button><button class="btn alt" onclick="home()">القائمة الرئيسية</button>`;
      }
      home();
    
