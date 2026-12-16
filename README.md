# Estudo XK0-006 · CompTIA Linux+

Material gratuito e interativo, em português, para quem vai fazer a certificação **CompTIA Linux+ (exame XK0-006 V8)**.

🔗 **Acesse o site:** https://fag-ov.github.io/CompTIALinux-XK0-006-V8/

## O que tem aqui

O conteúdo segue os 5 domínios oficiais do exame. Cada domínio tem:

- **Fichas**: flashcards para revisar os conceitos e comandos principais.
- **Laboratório**: tarefas práticas para fazer numa VM, com os comandos e como conferir o resultado. O progresso fica salvo no seu navegador.
- **Classificador**: um jogo em que você coloca cada item na categoria certa (por exemplo, comandos de PV, VG ou LV no LVM).
- **Simulado**: 15 questões sorteadas do banco do domínio, com explicação logo depois de cada resposta.

Também há:

- **Simulado completo**: prova cronometrada no formato do exame (90 questões, 90 minutos), distribuída pelos pesos oficiais, com nota de 100 a 900 e relatório por domínio.
- **Explicações animadas**: o boot como uma loja abrindo de manhã, a FHS como uma casa e as arquiteturas de CPU como idiomas.

## Domínios e pesos

| Domínio | Peso |
|---|---|
| 1.0 System Management | 23% |
| 2.0 Services and User Management | 20% |
| 3.0 Security | 18% |
| 4.0 Automation, Orchestration, and Scripting | 17% |
| 5.0 Troubleshooting | 22% |

## Como usar

Abra o site publicado pelo GitHub Pages ou abra o `index.html` direto no navegador. Não há build, dependências nem servidor.

Sugestão de estudo:

1. Estude um domínio por vez: fichas, laboratório e classificador.
2. Faça o simulado do domínio até passar de 80%.
3. Faça o simulado completo e revise primeiro os domínios abaixo de 70%.

## Publicar no GitHub Pages

1. Envie esta pasta para um repositório (por exemplo, `XK0-006`).
2. No repositório, vá em **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, o branch `main` e a pasta `/ (root)`.
4. Depois de alguns minutos, o site estará em `https://fag-ov.github.io/CompTIALinux-XK0-006-V8/`.

O arquivo `.nojekyll` faz o GitHub publicar os arquivos como estão, sem processar com Jekyll.

## Estrutura

```
index.html              página inicial
dominio-1.html … 5.html uma página por domínio
simulado.html           simulado completo
explicacoes/            explicações animadas
assets/style.css        visual (tema claro e escuro)
assets/app.js           fichas, laboratório, classificador e simulados
assets/data/domains.js  domínios, pesos e objetivos
assets/data/d1.js … d5.js  conteúdo de cada domínio
```

## Como adicionar ou corrigir questões

Cada domínio fica em `assets/data/dN.js`. Uma questão tem este formato:

```js
{ ref: "1.3", q: "Enunciado da questão", o: ["resposta certa", "errada 1", "errada 2", "errada 3"], e: "Explicação" }
```

A **primeira opção é sempre a correta**. O site embaralha as opções na hora de mostrar. Use crases para destacar comandos: `` `lvextend -r` ``.

Fichas usam `{ f: "frente", b: "verso" }` e tarefas de laboratório usam `{ t: "título", d: "descrição", cmd: "comandos", check: "como conferir" }`.

## Aviso

Este é um material **independente e não oficial**, sem afiliação com a CompTIA. As questões foram escritas para este projeto e **não são da prova real**. CompTIA e Linux+ são marcas da CompTIA, Inc.

A prova real também tem questões práticas (performance-based) que este site não reproduz. Pratique em máquinas virtuais com as duas famílias de distribuição (RPM e Debian).

## Ícone do Tux

O site usa o Tux como ícone. Baixe o arquivo SVG em [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tux.svg) e salve como `assets/tux.svg`. Sem esse arquivo, o site mostra o ícone `$_` no lugar.

O Tux foi criado por Larry Ewing com o GIMP, e o uso é livre desde que o autor seja creditado. O crédito já está no rodapé do site.

## Referências

- [Página oficial do CompTIA Linux+](https://www.comptia.org/en-us/certifications/linux/), onde estão os objetivos do exame.
- *CompTIA Linux+ Study Guide*, 6ª edição (Sybex/Wiley), usado como referência de estudo. Nenhum trecho do livro é reproduzido aqui.

Encontrou um erro? [Abra uma issue](https://github.com/Fag-OV/CompTIALinux-XK0-006-V8/issues/new/choose): há um formulário pronto para isso.
