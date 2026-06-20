# EcoSystem

Landing page institucional do **EcoSystem** — "a escada do sucesso é EcoSystem, o sistema que te impulsiona".

Site estático, sem dependências pagas, sem build step e sem frameworks: HTML + CSS + JavaScript puro (vanilla), pronto para publicar em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, etc).

## Preview

Abra `index.html` diretamente no navegador ou sirva a pasta com qualquer servidor estático:

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Depois acesse `http://localhost:8000`.

## Estrutura do projeto

```
ecosystem/
├── index.html          # Página única com todas as seções
├── css/
│   └── style.css       # Design tokens, layout e responsividade
├── js/
│   └── main.js         # Menu mobile, scroll reveal, contadores, skyline
├── img/
│   └── eco-badge.svg   # Emblema circular (vetorial, original)
└── README.md
```

## Seções da página

- **Header** fixo com navegação e CTA
- **Hero** — logotipo "EcoSystem" em relevo 3D sobre skyline tecnológico animado
- **Sobre** — apresentação do conceito do ecossistema
- **Recursos** — grade de funcionalidades
- **Níveis** — a "escada" de progresso em 4 etapas
- **Depoimentos**
- **FAQ** (accordion nativo via `<details>`)
- **CTA final**
- **Footer**

## Identidade visual

| Elemento | Cor | Uso |
|---|---|---|
| Amarelo brilhante | `#ffd23f` | Palavra "Eco", destaques, eyebrows |
| Branco prateado | `#f6f4ef` / `#cfd2d6` | Palavra "System", textos de destaque |
| Laranja | `#ff7a1a` | Contornos, brilhos, gradientes |
| Vermelho | `#e8321a` | Sombras, contraste, glow |
| Fundo escuro | `#0a0604` / `#15100c` | Base do site, seções |

### Emblema

`img/eco-badge.svg` é um emblema circular 100% vetorial e original (sem imagens de banco, sem IA generativa de imagem), composto por:
anel externo dourado com parafusos, trilha de células solares, engrenagem, painel solar, fios trançados, núcleo de esferas metálicas conectadas e duas folhas (dourada e verde) como elemento de assinatura. Pode ser redimensionado livremente sem perda de qualidade.

Tipografia:
- **Orbitron** — display/títulos (visual tecnológico, geométrico)
- **Rajdhani** — corpo de texto e UI

As duas fontes são carregadas via Google Fonts (gratuitas, open source, sem custo).

## Tecnologias

- HTML5 semântico
- CSS3 puro (custom properties, grid, flexbox, animações)
- JavaScript vanilla (sem frameworks, sem build)
- SVG inline para o skyline

Nenhuma biblioteca paga, nenhuma chave de API, nenhum serviço de terceiros pago é utilizado.

## Publicando no GitHub Pages

1. Crie um repositório novo no GitHub e suba este conteúdo.
2. Em **Settings → Pages**, selecione a branch `main` e a pasta raiz (`/`).
3. Aguarde alguns minutos — o site ficará disponível em `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.

## Licença

Use, modifique e publique livremente este projeto.
