// Interações do site Gerencial PGN. Incluído no <head> (defer) ANTES do Alpine:
// registra os componentes no evento alpine:init e liga as animações de rolagem.
// Sem JavaScript tudo continua visível (as classes de animação só valem com html.js).
(function () {
  'use strict';

  var reduzMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -------------------------------------------------------------------------------------------
  // Componentes Alpine
  // -------------------------------------------------------------------------------------------
  document.addEventListener('alpine:init', function () {
    var Alpine = window.Alpine;

    // Formulários de lead (/contato e /newsletter) enviados via fetch, com resposta JSON.
    Alpine.data('formLead', function () {
      return {
        enviando: false,
        sucesso: false,
        erros: {},
        erro: '',
        nome: '',
        init: function () {
          // UTMs da URL (ou da sessão) nos campos ocultos.
          var self = this;
          try {
            var params = new URLSearchParams(location.search);
            var salvo = JSON.parse(sessionStorage.getItem('pgn_utm') || '{}');
            ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
              if (params.get(k)) salvo[k] = params.get(k).slice(0, 255);
            });
            sessionStorage.setItem('pgn_utm', JSON.stringify(salvo));
            self.$nextTick(function () {
              self.$el.querySelectorAll('[data-utm]').forEach(function (campo) {
                if (!campo.value && salvo[campo.dataset.utm]) campo.value = salvo[campo.dataset.utm];
              });
            });
          } catch (e) {}
        },
        mascararTelefone: function (ev) {
          var d = ev.target.value.replace(/\D/g, '').slice(0, 13);
          if (d.length > 11) { ev.target.value = '+' + d; return; }
          var r = d;
          if (d.length > 6) r = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
          else if (d.length > 2) r = '(' + d.slice(0, 2) + ') ' + d.slice(2);
          else if (d.length) r = '(' + d;
          ev.target.value = r;
        },
        enviar: function (form, acao) {
          var self = this;
          if (self.enviando) return;
          self.enviando = true;
          self.erros = {};
          self.erro = '';
          var dados = new URLSearchParams(new FormData(form));
          fetch(acao || form.getAttribute('action'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
            body: dados,
            credentials: 'same-origin',
          })
            .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
            .then(function (resp) {
              if (resp.ok) {
                self.nome = resp.nome || '';
                self.sucesso = true;
                return;
              }
              self.erros = resp.erros || {};
              self.erro = resp.erro || (Object.keys(self.erros).length ? '' : 'Não foi possível enviar agora. Tente novamente.');
              var primeiro = Object.keys(self.erros)[0];
              if (primeiro && form.elements[primeiro] && form.elements[primeiro].focus) form.elements[primeiro].focus();
            })
            .catch(function () { self.erro = 'Sem conexão. Verifique sua internet e tente novamente.'; })
            .finally(function () { self.enviando = false; });
        },
      };
    });

    // Modal de pedido rápido (materiais e dúvidas).
    Alpine.data('modalLead', function () {
      return {
        aberto: false,
        interesse: 'contato',
        titulo: '',
        texto: '',
        abrir: function (d) {
          d = d || {};
          this.interesse = d.interesse || 'contato';
          this.titulo = d.titulo || 'Fale com a gente';
          this.texto = d.texto || 'Preencha seus dados e nossa equipe entra em contato.';
          this.aberto = true;
        },
      };
    });

    // Banner da home: troca automática com barra de progresso, pausa no hover e arraste no celular.
    Alpine.data('banner', function (total, intervalo) {
      return {
        atual: 0,
        total: total,
        intervalo: intervalo || 7000,
        pausado: false,
        inicio: 0,
        progresso: 0,
        toqueX: null,
        init: function () {
          var self = this;
          self.inicio = performance.now();
          if (reduzMovimento) return;
          var passo = function (t) {
            if (!self.pausado && !document.hidden) {
              self.progresso = Math.min(1, (t - self.inicio) / self.intervalo);
              if (self.progresso >= 1) self.ir(self.atual + 1);
            } else {
              self.inicio = t - self.progresso * self.intervalo;
            }
            requestAnimationFrame(passo);
          };
          requestAnimationFrame(passo);
        },
        ir: function (i) {
          this.atual = (i + this.total) % this.total;
          this.inicio = performance.now();
          this.progresso = 0;
        },
        tocar: function (e) { this.toqueX = e.touches[0].clientX; },
        soltar: function (e) {
          if (this.toqueX === null) return;
          var dx = e.changedTouches[0].clientX - this.toqueX;
          if (Math.abs(dx) > 50) this.ir(this.atual + (dx < 0 ? 1 : -1));
          this.toqueX = null;
        },
      };
    });

    // Carrossel rotativo de cards (seção de nichos da home). Trilha com scroll-snap em x-ref="trilha":
    // avança um card a cada `intervalo` ms e volta ao início no fim. Só gira com a seção na tela (o
    // visitante sempre vê o primeiro card ao chegar). Pausa com o mouse em cima, com foco dentro ou com
    // a aba oculta; sem rotação automática com prefers-reduced-motion.
    Alpine.data('carrossel', function (intervalo) {
      return {
        atual: 0,
        total: 0,
        noFim: false,
        pausado: false,
        visivel: false,
        timer: null,
        init: function () {
          var self = this;
          var trilha = self.$refs.trilha;
          if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entradas) {
              var agora = entradas[0].isIntersecting;
              if (agora && !self.visivel) self.reiniciar(); // o primeiro card fica o intervalo inteiro
              self.visivel = agora;
            }, { threshold: 0.35 }).observe(trilha);
          } else {
            self.visivel = true;
          }
          self.total = trilha.children.length;
          trilha.addEventListener('scroll', function () { self.medir(); }, { passive: true });
          window.addEventListener('resize', function () { self.medir(); });
          self.medir();
          self.reiniciar();
        },
        reiniciar: function () {
          var self = this;
          clearInterval(self.timer);
          if (reduzMovimento) return;
          self.timer = setInterval(function () {
            if (self.visivel && !self.pausado && !document.hidden) self.avancar(1);
          }, intervalo || 5000);
        },
        destroy: function () { clearInterval(this.timer); },
        medir: function () {
          var trilha = this.$refs.trilha;
          var cards = trilha.children;
          var x = trilha.scrollLeft;
          var perto = 0;
          for (var i = 0; i < cards.length; i++) {
            if (Math.abs(cards[i].offsetLeft - cards[0].offsetLeft - x) < Math.abs(cards[perto].offsetLeft - cards[0].offsetLeft - x)) perto = i;
          }
          this.atual = perto;
          this.noFim = x + trilha.clientWidth >= trilha.scrollWidth - 4;
        },
        ir: function (i) {
          var trilha = this.$refs.trilha;
          var cards = trilha.children;
          i = (i + cards.length) % cards.length;
          trilha.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: reduzMovimento ? 'auto' : 'smooth' });
        },
        avancar: function (passo) {
          if (passo > 0) this.noFim ? this.ir(0) : this.ir(this.atual + 1);
          else this.atual === 0 ? this.ir(this.total - 1) : this.ir(this.atual - 1);
        },
        // Setas e pontos: navegam e recomeçam a contagem da rotação.
        proximo: function () { this.avancar(1); this.reiniciar(); },
        anterior: function () { this.avancar(-1); this.reiniciar(); },
      };
    });
  });

  // -------------------------------------------------------------------------------------------
  // Animações de rolagem
  // -------------------------------------------------------------------------------------------
  function iniciarRevelar() {
    var alvos = document.querySelectorAll('[data-revelar], [data-gantt], [data-desenhar]');
    if (!('IntersectionObserver' in window) || reduzMovimento) {
      alvos.forEach(function (el) { el.classList.add('visivel'); });
      return;
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    alvos.forEach(function (el) { obs.observe(el); });
  }

  // Números que contam até o valor (data-contador="68" data-sufixo="%").
  function iniciarContadores() {
    var alvos = document.querySelectorAll('[data-contador]');
    if (!alvos.length) return;
    var animar = function (el) {
      var fim = parseFloat(el.dataset.contador);
      var casas = (el.dataset.contador.split('.')[1] || '').length;
      var sufixo = el.dataset.sufixo || '';
      if (reduzMovimento) { el.textContent = fim.toFixed(casas).replace('.', ',') + sufixo; return; }
      var t0 = null;
      var dur = 1600;
      var passo = function (t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 4);
        el.textContent = (fim * ease).toFixed(casas).replace('.', ',') + sufixo;
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    };
    if (!('IntersectionObserver' in window)) { alvos.forEach(animar); return; }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { animar(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    alvos.forEach(function (el) { obs.observe(el); });
  }

  // Cartões que inclinam levemente seguindo o mouse (só com mouse).
  function iniciarInclinar() {
    if (reduzMovimento || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('[data-inclinar]').forEach(function (el) {
      var forca = parseFloat(el.dataset.inclinar) || 6;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', (-y * forca).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * forca).toFixed(2) + 'deg');
      });
      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  // Barra de progresso no cabeçalho + parallax (data-parallax="0.15") em um único rAF.
  function iniciarRolagem() {
    var barra = document.querySelector('[data-progresso]');
    var parallax = reduzMovimento ? [] : Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    var artigo = document.querySelector('[data-artigo]');
    var pendente = false;
    var atualizar = function () {
      pendente = false;
      var y = window.scrollY;
      if (barra) {
        // No artigo do blog mede a leitura do texto; nas demais páginas, a rolagem da página.
        var topo = artigo ? artigo.offsetTop - 120 : 0;
        var altura = artigo ? artigo.offsetHeight - window.innerHeight * 0.6 : document.documentElement.scrollHeight - window.innerHeight;
        var p = altura > 0 ? Math.min(1, Math.max(0, (y - topo) / altura)) : 0;
        barra.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      }
      parallax.forEach(function (el) {
        var v = parseFloat(el.dataset.parallax) || 0.1;
        el.style.transform = 'translate3d(0,' + (y * v).toFixed(1) + 'px,0)';
      });
    };
    window.addEventListener('scroll', function () {
      if (!pendente) { pendente = true; requestAnimationFrame(atualizar); }
    }, { passive: true });
    atualizar();
  }

  // Destaque do item do índice do artigo conforme a leitura.
  function iniciarIndice() {
    var links = document.querySelectorAll('[data-indice] a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var mapa = {};
    links.forEach(function (a) { mapa[a.getAttribute('href').slice(1)] = a; });
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('indice-ativo'); });
          var a = mapa[e.target.id];
          if (a) a.classList.add('indice-ativo');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(mapa).forEach(function (id) {
      var h = document.getElementById(id);
      if (h) obs.observe(h);
    });
  }

  function iniciar() {
    iniciarRevelar();
    iniciarContadores();
    iniciarInclinar();
    iniciarRolagem();
    iniciarIndice();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
