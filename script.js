// ===== CONFIGURAÇÃO — número do WhatsApp da Suptec (só números, com 55 + DDD) =====
const WHATSAPP = "5511997486668";

// Imagens de cada projeto (pasta img)
const GALERIAS = {
  estoque: [
    ["img/estoque-1.jpg", "Painel com indicadores e lista de ingredientes"],
    ["img/estoque-2.jpg", "Alertas de ingredientes que precisam de reposição"],
  ],
  fornecedores: [
    ["img/fornecedores-1.jpg", "Painel e cadastro de fornecedores"],
    ["img/fornecedores-2.jpg", "Lista de fornecedores com avaliações"],
  ],
  conecta: [
    ["img/conecta-1.jpg", "Tela inicial do aluno: tema, dificuldade e modo de jogo"],
    ["img/conecta-2.jpg", "Login com confirmação em duas etapas"],
    ["img/conecta-celular.jpg", "Versão para celular"],
  ],
  autoclean: [
    ["img/autoclean-1.jpg", "Formulário de agendamento"],
    ["img/autoclean-2.jpg", "Catálogo de serviços e preços"],
    ["img/autoclean-celular.jpg", "Versão para celular"],
  ],
};

// Links de WhatsApp usam o número configurado acima
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => (a.href = `https://wa.me/${WHATSAPP}`));

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Menu no celular
const menuBotao = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");
menuBotao.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuBotao.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
  })
);

// Borda no topo ao rolar
const topo = document.getElementById("topo");
const marcarTopo = () => topo.classList.toggle("rolado", scrollY > 40);
addEventListener("scroll", marcarTopo, { passive: true });
marcarTopo();

// Animação ao aparecer na tela
const alvos = document.querySelectorAll(".vantagem, .lista-servicos li, .projeto, .passos li, .duvidas details, .contato-caixa, .secao-cabecalho, .chamada-conteudo");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (itens) => itens.forEach((i) => i.isIntersecting && (i.target.classList.add("visivel"), obs.unobserve(i.target))),
    { threshold: 0.12 }
  );
  alvos.forEach((el) => { el.classList.add("revelar"); obs.observe(el); });
}

// Galeria
const galeria = document.getElementById("galeria");
const gImg = galeria.querySelector("img");
const gLegenda = galeria.querySelector("figcaption");
let lista = [], atual = 0;

function mostrar(i) {
  atual = (i + lista.length) % lista.length;
  const [src, legenda] = lista[atual];
  gImg.src = src;
  gImg.alt = legenda;
  gLegenda.textContent = lista.length > 1 ? `${legenda} (${atual + 1}/${lista.length})` : legenda;
  galeria.querySelectorAll(".galeria-seta").forEach((b) => (b.hidden = lista.length < 2));
}
document.querySelectorAll("[data-galeria]").forEach((botao) =>
  botao.addEventListener("click", () => {
    lista = GALERIAS[botao.dataset.galeria];
    mostrar(0);
    galeria.showModal();
  })
);
galeria.querySelector(".galeria-fechar").addEventListener("click", () => galeria.close());
galeria.querySelector(".anterior").addEventListener("click", () => mostrar(atual - 1));
galeria.querySelector(".proxima").addEventListener("click", () => mostrar(atual + 1));
galeria.addEventListener("click", (e) => e.target === galeria && galeria.close());
galeria.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") mostrar(atual + 1);
  if (e.key === "ArrowLeft") mostrar(atual - 1);
});

// Formulário -> abre o WhatsApp com a mensagem pronta
document.getElementById("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Olá! Meu nome é ${d.get("nome")}.\nTenho interesse em: ${d.get("tipo")}.\n\n${d.get("mensagem")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});
