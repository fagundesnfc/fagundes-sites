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
   - fotoGoogle: (opcional) foto da plaquinha de AVALIAÇÃO NO GOOGLE
                desse cliente. Se tiver, o card mostra as duas fotos
                lado a lado. Se não tiver, apague a linha ou deixe "".

   O número "empresas atendidas" lá em cima é fixo (50).
   Para mudar, edite data-target="50" no index.html.
   ========================================================= */

const PROJETOS = [
  {
    nome: "Tôa Tôa Adega e Tabacaria",
    segmento: "Adega e tabacaria",
    categoria: "Alimentação e Bebidas",
    local: "Guaianazes",
    link: "https://fagundesnfc.github.io/toatoa-adega",
    foto: "assets/plaquinhas/toatoa.jpg",
    fotoGoogle: "assets/plaquinhas/toatoa-google.jpg"
  },
  {
    nome: "Weliton Som",
    segmento: "Som automotivo",
    categoria: "Comércio e Serviços",
    local: "Vila Fukuya",
    link: "https://fagundesnfc.github.io/weliton-som",
    foto: "assets/plaquinhas/weliton-som.jpg",
    fotoGoogle: "assets/plaquinhas/weliton-som-google.jpg"
  },
  {
    nome: "Studio Sofis",
    segmento: "Estética e beleza",
    categoria: "Beleza",
    local: "",
    link: "https://pixel-perfect-replay-66247.lovable.app",
    foto: "assets/plaquinhas/studio-sofis.jpg",
    fotoGoogle: "assets/plaquinhas/studio-sofis-google.jpg"
  },
  {
    nome: "3R Grill",
    segmento: "Boutique de carnes premium",
    categoria: "Alimentação e Bebidas",
    local: "",
    link: "https://r-grill-meat-market.lovable.app",
    foto: "assets/plaquinhas/3r-grill.jpg",
    fotoGoogle: "assets/plaquinhas/3r-grill-google.jpg"
  },
  {
    nome: "Espetinhos Apolo",
    segmento: "Restaurante e espetinhos",
    categoria: "Alimentação e Bebidas",
    local: "Guarulhos",
    link: "https://fagundesnfc.github.io/espetinho-apolo/",
    foto: "assets/plaquinhas/espetinho-apolo.jpg"
  },
  {
    nome: "Chute Inicial Corinthians",
    segmento: "Escolinha de futebol",
    categoria: "Comércio e Serviços",
    local: "Guaianazes",
    link: "https://chute-inicial-futebol-com-arte.lovable.app",
    foto: "assets/plaquinhas/chute-inicial.jpg",
    fotoGoogle: "assets/plaquinhas/chute-inicial-google.jpg"
  },
  {
    nome: "A.D. São Caetano",
    segmento: "Escolinha de futebol",
    categoria: "Comércio e Serviços",
    local: "Guaianazes",
    link: "https://sao-caetano-escolinha-hub.lovable.app",
    foto: "assets/plaquinhas/sao-caetano.jpg",
    fotoGoogle: "assets/plaquinhas/sao-caetano-google.jpg"
  },
  {
    nome: "Bella Esmalteria Spa",
    segmento: "Esmalteria e spa",
    categoria: "Beleza",
    local: "Guaianazes",
    link: "https://6af4c9f42d950.site123.me",
    foto: "assets/plaquinhas/bella-esmalteria.jpg"
  },
  {
    nome: "Grupo Alencar",
    segmento: "Odontologia e harmonização facial",
    categoria: "Saúde",
    local: "",
    link: "[LINK]",
    foto: "assets/plaquinhas/grupo-alencar.jpg"
  },
  {
    nome: "Elis Boutique",
    segmento: "Roupas e acessórios",
    categoria: "Comércio e Serviços",
    local: "",
    link: "https://elis-boutique-style-story.lovable.app",
    foto: "assets/plaquinhas/elis-boutique.jpg"
  },
  {
    nome: "Moreko's Virtual",
    segmento: "Presentes e variedades",
    categoria: "Comércio e Serviços",
    local: "",
    link: "https://morekos-pocket-bazaar.lovable.app",
    foto: "assets/plaquinhas/morekos-virtual.jpg",
    fotoGoogle: "assets/plaquinhas/morekos-virtual-google.jpg"
  },
  {
    nome: "Pet Beto",
    segmento: "Banho e tosa",
    categoria: "Comércio e Serviços",
    local: "",
    link: "https://beto-paws-and-polish.lovable.app",
    foto: "assets/plaquinhas/pet-beto.jpg",
    fotoGoogle: "assets/plaquinhas/pet-beto-google.jpg"
  },
  {
    nome: "JM Real Construção & Decoração",
    segmento: "Construção e decoração",
    categoria: "Comércio e Serviços",
    local: "Ferraz de Vasconcelos",
    link: "https://jm-real-lar-e-acabamento.lovable.app",
    foto: "assets/plaquinhas/jm-real.jpg",
    fotoGoogle: "assets/plaquinhas/jm-real-google.jpg"
  },
  {
    nome: "Barbearia do Pedrinho",
    segmento: "Barbearia",
    categoria: "Beleza",
    local: "",
    link: "https://pedrinho-first-come-fade.lovable.app",
    foto: "assets/plaquinhas/barbearia-do-pedrinho.jpg"
  },
  {
    nome: "Pet Shop Fagundes",
    segmento: "Banho e tosa",
    categoria: "Comércio e Serviços",
    local: "Ferraz de Vasconcelos",
    link: "https://fagundesnfc.github.io/petshop-fagundes",
    foto: ""
  },
  {
    nome: "Start Clínica Odontológica",
    segmento: "Odontologia",
    categoria: "Saúde",
    local: "Guaianazes",
    link: "[LINK]",
    foto: ""
  }
];
