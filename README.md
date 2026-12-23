# Edilma & Design

<div align="center">

**Loja de presentes personalizados feitos com carinho em João Pessoa**

![Next.js](https://img.shields.io/badge/Next.js-15.5.31-111111?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

<div align="center">
  <img src=".github/assets/edilma-banner.svg" alt="Banner personalizado da Edilma & Design" width="100%">
</div>

## Sobre o projeto

A Edilma & Design é uma loja virtual adaptável a celulares e computadores, criada para apresentar camisetas, canecas e presentes personalizados. A identidade visual combina tons creme, terracota, verde e detalhes em azul profundo, seguindo uma estética artesanal e acolhedora.

Este projeto transforma o catálogo em uma experiência de compra simples: o cliente escolhe uma peça, inclui sua ideia de personalização e monta o pedido antes de continuar a conversa pelo WhatsApp.

## Recursos

- Catálogo de camisetas, canecas e kits para presente.
- Modal de personalização com texto e referência visual.
- Sacola com quantidade, itens personalizados e subtotal estimado.
- Persistência da sacola no `localStorage` do navegador.
- Galeria dinâmica de demonstrações por meio de `public/images/`.
- Finalização orientada para o WhatsApp da loja.
- Layout responsivo para celular e computador.
- Exportação estática pronta para hospedagem.
- Metadados e identidade visual para redes sociais.

## Como funciona

1. O cliente escolhe uma peça no catálogo.
2. Informa a frase, nome, cores ou ideia de personalização.
3. Opcionalmente, seleciona uma imagem ou PDF como referência.
4. O nome do arquivo é registrado na sacola e deve ser enviado na conversa do WhatsApp.
5. O pedido é enviado para o atendimento, onde preço final, prazo, pagamento e frete são confirmados.

## Tecnologias

- **Next.js 15** — estrutura de interface e exportação estática.
- **React 18** — componentes e estado da experiência.
- **TypeScript** — tipagem da aplicação.
- **Tailwind CSS** — base auxiliar de estilos.
- **CSS customizado** — identidade visual, responsividade e componentes.
- **Lucide React** — ícones da interface.

## Estrutura principal

```text
edilma/
├── app/
│   ├── page.tsx          # Catálogo, personalização e sacola
│   ├── DemoCarousel.tsx  # Galeria de demonstrações
│   ├── layout.tsx        # Metadados e estrutura global
│   └── globals.css       # Estilos principais
├── public/
│   ├── images/           # Fotos da galeria dinâmica
│   └── edilma-mark.svg   # Marca da loja
├── scripts/
│   └── prepare-gallery.cjs
└── next.config.mjs       # Configuração de exportação estática
```

## Desenvolvimento local

Requisitos:

- Node.js 18.17 ou superior.
- npm 10.9.9.

```bash
cd edilma
npm ci
npm run dev
```

Acesse `http://localhost:3000`.

## Comandos disponíveis

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run check` | Executa a validação TypeScript |
| `npm run lint` | Executa o lint do Next.js |
| `npm run build` | Gera o site estático em `out/` |
| `npm start` | Comando de servidor local da Next.js |

## Publicação

O projeto usa `output: 'export'` e gera uma versão estática em `out/`.

```bash
cd edilma
npm run build
```

Para publicar na Vercel, importe o repositório GitHub e configure:

- Diretório raiz: `edilma`
- Comando de build: `npm run build`
- Diretório de saída: `out`

Também é possível hospedar o conteúdo de `out/` em qualquer serviço de arquivos estáticos.

## Catálogo e personalização

Os produtos atuais estão definidos em `app/page.tsx`. Para alterar nome, descrição, preço ou foto, edite o objeto correspondente dentro do catálogo.

O upload não envia o arquivo para um banco ou servidor: ele apenas preserva o nome do arquivo selecionado na sacola. O cliente envia a arte original diretamente na conversa com a loja pelo WhatsApp.

## Pagamentos e pedidos

Esta versão não processa pagamentos, reservas, estoque ou confirmação automática de entrega. O pedido é enviado como uma solicitação pelo WhatsApp para:

- **WhatsApp:** [+55 (83) 98141-7995](https://wa.me/5583981417995)
- **Instagram:** [@edilmasat.design](https://www.instagram.com/edilmasat.design/)

Para operar pagamentos e gestão completa de pedidos, será necessário integrar um checkout, um gateway de pagamento e uma base de dados ou plataforma comercial.

## Autoria

Desenvolvido por **Leandro Timoteo**.

- **Engenharia de Software:** [Leandro Timoteo](https://www.linkedin.com/in/leandro-tim%C3%B3teo-ads)
- **WhatsApp:** [+55 (83) 98783-0223](https://wa.me/5583987830223)
- GitHub: [LeandroTimoteo](https://github.com/LeandroTimoteo)
- E-mail: [leandrinhots6@gmail.com](mailto:leandrinhots6@gmail.com)
- Repositório: [edilma.design.br](https://github.com/LeandroTimoteo/edilma.design.br)

## Licença

Consulte os responsáveis pelo projeto antes de reutilizar imagens, identidade visual ou materiais comerciais da loja.
