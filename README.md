# Edilma & Design

Loja online em português do Brasil, com Next.js, TypeScript e Tailwind CSS. O layout é adaptável a celular e computador e preserva o visual creme, terracota e verde da referência.

## Desenvolvimento

Requer Node.js 18.17 ou superior e npm 10.9.9. Rode `npm ci` e `npm run dev`; a página abre em `http://localhost:3000`. `npm run build` exporta uma versão estática para `out/`, pronta para hospedagem estática.

## Recursos

O catálogo apresenta camisetas, canecas e presentes. A personalização coleta as instruções e o nome da arte selecionada; para anexar o arquivo, o cliente ainda precisa enviá-lo na conversa de WhatsApp. A sacola calcula quantidades e subtotal. A finalização prepara um pedido para o WhatsApp +55 (83) 98141-7995.

Os preços e produtos de exemplo são editáveis em `app/page.tsx`. A camiseta e a caneca do catálogo usam fotos próprias em `public/`; o kit ainda usa uma foto de referência do Unsplash. A galeria de demonstração descobre automaticamente imagens em `public/images/` e gera seu manifesto ao iniciar o desenvolvimento ou criar o build. Reinicie `npm run dev` depois de adicionar fotos durante uma sessão local.

## Checkout, pagamento e persistência

Esta versão não processa pagamentos nem confirma disponibilidade, prazo ou frete: esses detalhes são combinados pelo WhatsApp antes da confirmação. A sacola e as instruções ficam salvas no armazenamento local do navegador; pedidos e arquivos não são enviados a um banco de dados. O site encaminha a solicitação de orçamento pelo WhatsApp. Shopify não foi ativado para este projeto. Para operar checkout, pagamentos e gestão de pedidos, a loja precisará ser conectada ao serviço comercial escolhido e receber as configurações correspondentes.
