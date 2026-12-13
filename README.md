# Biblioteca Noturna

Uma pequena app (PWA) para ler histórias de dark romance no telemóvel. Instala-se no ecrã principal, guarda o progresso de cada história e funciona offline.

Histórias incluídas:

- **Fio Vermelho**: prólogo e 10 capítulos.

## Abrir e instalar

O site é publicado com GitHub Pages. No telemóvel, abre o endereço do site e depois:

- **Android (Chrome):** toca em "Instalar no telemóvel" na estante, ou abre o menu ⋮ e escolhe "Instalar app".
- **iPhone (Safari):** toca em Partilhar e depois em "Adicionar ao ecrã principal".

## Acrescentar uma história nova

1. Copia a pasta `historias/_modelo/` para `historias/<id>/`. O id não pode ter espaços nem acentos, por exemplo `historias/coroa-de-espinhos/`.
2. Abre o `livro.js` e troca `"_modelo"` pelo mesmo id. Depois preenche:
   - título, frase da capa e personagens;
   - capítulos (`chapters`).
   Se a história for grande, divide os capítulos por vários ficheiros. Cada ficheiro extra começa com:
   ```js
   window.LIVROS["coroa-de-espinhos"].chapters.push({ ... }, { ... });
   ```
3. Acrescenta a história em `historias/catalogo.js`:
   ```js
   {
     id: "coroa-de-espinhos",
     ficheiros: ["livro.js", "capitulos-01-05.js"]
   }
   ```
4. Faz commit e push. O GitHub Pages atualiza o site em cerca de 1 minuto, e a app no telemóvel apanha a versão nova da próxima vez que abrir com internet.

### Convenções do texto

| No texto | Aparece como |
| --- | --- |
| linha em branco | novo parágrafo |
| `— Olá.` | diálogo (alinhado à esquerda) |
| `> Para a C.` | inscrição ou carta (rosa, centrada, itálico) |
| `***` | quebra de cena ✦ ✦ ✦ |
| `— FIM —` | marca de fim |

Se o primeiro capítulo se chamar "Prólogo", os seguintes são numerados 01, 02, …

### Ilustrações

Os campos `art` (de cada capítulo) e `cover` (na estante) aceitam um dos desenhos néon que já existem: `storm`, `door`, `key`, `mask`, `window`, `moon`, `silk`, `thread`, `letter`, `fire` ou `book`. Também aceitam o caminho de uma imagem, por exemplo `historias/coroa-de-espinhos/imagens/capa.jpg`.

## Estrutura

```
index.html              página da app
js/app.js               estante, capa, índice, personagens, leitor
js/art.js               ilustrações néon (SVG)
css/style.css           estilo
sw.js                   offline (lê a lista de histórias do catálogo)
historias/catalogo.js   lista de histórias
historias/<id>/         ficheiros de cada história
historias/_modelo/      modelo para copiar
```

## Testar no computador

Basta servir a pasta com qualquer servidor estático, por exemplo `npx serve .` ou `python -m http.server`, e abrir `http://localhost:<porta>`.
