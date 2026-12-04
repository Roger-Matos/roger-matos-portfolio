# Roger Matos · QA & SDET

Portfólio profissional de Roger Matos, Analista de Qualidade de Software e SDET.

**Site:** https://roger-matos-portfolio.vercel.app

Site estático em HTML, CSS e JavaScript, com temas claro e escuro, conteúdo em português e inglês, filtros de projetos e layout responsivo.

## Executar localmente

Abra `dist/index.html` no navegador ou sirva a pasta `dist` com um servidor HTTP local:

```sh
python -m http.server 8080 --directory dist
```

Depois acesse http://localhost:8080.

## Estrutura

- `dist/index.html`: estrutura e conteúdo principal.
- `dist/css/`: estilos, refinamentos e identidade visual.
- `dist/js/`: interações, traduções, projetos e retrato ASCII.
- `dist/assets/`: foto, currículo e marca RM.

## Publicação na Vercel

O site não precisa de build. Para importar este repositório na Vercel, selecione o preset **Other**, use `dist` como **Root Directory** e deixe o comando de build vazio.

Para publicar pelo CLI na conta e no projeto existentes:

```sh
cd dist
vercel deploy --prod --yes --project roger-matos-portfolio --scope roger-matos
```

## Projetos apresentados

O Dashboard QA da Deskfy é descrito como experiência profissional. Seu código, acesso e dados internos não fazem parte deste repositório.

## Referência visual

A estrutura inicial foi inspirada no portfólio de [Julie Godoi](https://juliegodoi.vercel.app/), com adaptação de conteúdo, identidade visual e navegação para Roger Matos.
