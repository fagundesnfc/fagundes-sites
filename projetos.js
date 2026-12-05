/* =========================================================
   PORTFÓLIO — EMPRESAS ATENDIDAS
   ---------------------------------------------------------
   Para ADICIONAR um cliente: copie um bloco { ... }, cole no
   final da lista (antes do "];") e troque os dados.
   Para REMOVER: apague o bloco inteiro do cliente.

   Campos:
   - nome:      nome da empresa
   - segmento:  texto livre que aparece no card (ex.: "Barbearia")
   - categoria: usada no filtro. Use EXATAMENTE uma destas:
                "Beleza" | "Saúde" | "Alimentação e Bebidas" | "Comércio e Serviços"
   - local:     bairro/cidade (deixe "" para não mostrar)
   - link:      endereço do site. Se ainda não tiver, deixe "[LINK]"
                e o botão "Ver site" fica escondido.
   - foto:      foto da PLAQUINHA desse cliente, dentro de
                assets/plaquinhas/ (ex.: "assets/plaquinhas/toatoa-adega.jpg").
                Deixe "" e o card mostra o espaço "Foto da plaquinha".

   O contador "empresas atendidas" é calculado sozinho
   pela quantidade de clientes desta lista.
   ========================================================= */

const PROJETOS = [
  {
    nome: "Tôa Tôa Adega e Tabacaria",
    segmento: "Adega e tabacaria",
    categoria: "Alimentação e Bebidas",
    local: "Guaianazes",
    link: "https://fagundesnfc.github.io/toatoa-adega",
    foto: ""   // ex.: "assets/plaquinhas/toatoa-adega.jpg"
  },
  {
    nome: "Weliton Som",
    segmento: "Som automotivo",
    categoria: "Comércio e Serviços",
    local: "Vila Fukuya",
    link: "https://fagundesnfc.github.io/weliton-som",
    foto: ""   // ex.: "assets/plaquinhas/weliton-som.jpg"
  },
  {
    nome: "Pet Shop Fagundes",
    segmento: "Banho e tosa",
    categoria: "Comércio e Serviços",
    local: "Ferraz de Vasconcelos",
    link: "https://fagundesnfc.github.io/petshop-fagundes",
    foto: ""   // ex.: "assets/plaquinhas/petshop-fagundes.jpg"
  },
  {
    nome: "Start Clínica Odontológica",
    segmento: "Odontologia",
    categoria: "Saúde",
    local: "Guaianazes",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/start-clinica.jpg"
  },
  {
    nome: "JM Real Construção & Decoração",
    segmento: "Construção e decoração",
    categoria: "Comércio e Serviços",
    local: "Ferraz de Vasconcelos",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/jm-real.jpg"
  },
  {
    nome: "Studio Sofis",
    segmento: "Estética e beleza",
    categoria: "Beleza",
    local: "",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/studio-sofis.jpg"
  },
  {
    nome: "Moreko's Virtual",
    segmento: "Presentes e variedades",
    categoria: "Comércio e Serviços",
    local: "",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/morekos-virtual.jpg"
  },
  {
    nome: "Barbearia do Pedrinho",
    segmento: "Barbearia",
    categoria: "Beleza",
    local: "",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/barbearia-do-pedrinho.jpg"
  },
  {
    nome: "Marisa da Sobrancelhas",
    segmento: "Sobrancelhas e cílios",
    categoria: "Beleza",
    local: "Itaquera",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/marisa-sobrancelhas.jpg"
  },
  {
    nome: "3R Grill",
    segmento: "Boutique de carnes premium",
    categoria: "Alimentação e Bebidas",
    local: "",
    link: "[LINK]",
    foto: ""   // ex.: "assets/plaquinhas/3r-grill.jpg"
  }
];
