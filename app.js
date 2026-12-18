/* ========================================
   CONFIGURAÇÕES
======================================== */

const $ = selector => document.querySelector(selector);

const uid = () =>
  Math.random().toString(36).slice(2, 10) +
  Date.now().toString(36);

const escapeHTML = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

/* ========================================
   TIPOS DE PÁGINA
======================================== */

const types = {
  cover: "Capa",
  agenda: "Agenda",
  article: "Notícia",
  metrics: "Indicadores",
  gallery: "Galeria"
};

/* ========================================
   CRIAR ITENS E PÁGINAS
======================================== */

const item = (
  title = "",
  body = "",
  value = ""
) => ({
  id: uid(),
  title,
  body,
  value,
  image: "",
  imageSize: 100,
  imageHidden: false,
  imageFit: "cover"
});

const page = (
  type,
  title,
  body = "",
  items = []
) => ({
  id: uid(),
  type,
  title,
  body,
  image: "",
  imageSize: 100,
  imageHidden: false,
  imageFit: "cover",
  items
});

/* ========================================
   ILUSTRAÇÕES DE EXEMPLO
======================================== */

function illustration(variant = 0) {

  const palettes = [
    [
      "#383a3d",
      "#73767b",
      "#c5c7ca",
      "#d10b24"
    ],
    [
      "#46484c",
      "#85878b",
      "#d5d6d8",
      "#d10b24"
    ],
    [
      "#35373a",
      "#696c70",
      "#b7b9bd",
      "#d10b24"
    ]
  ];

  const [
    dark,
    mid,
    light,
    highlight
  ] = palettes[variant % palettes.length];

  const beams = Array.from(
    { length: 7 },
    (_, i) => {

      const x = i * 150;

      return `
        <path
          d="M${x} 0
             L${x + 100} 180
             L${x + 100} 330"
          fill="none"
          stroke="${light}"
          stroke-width="9"
        />
      `;
    }
  ).join("");

  const machines = Array.from(
    { length: 5 },
    (_, i) => {

      const x = 70 + i * 165;

      return `
        <g transform="translate(${x} 236)">

          <rect
            width="126"
            height="75"
            rx="5"
            fill="${mid}"
          />

          <rect
            x="12"
            y="12"
            width="70"
            height="35"
            rx="3"
            fill="${dark}"
          />

          <rect
            x="91"
            y="11"
            width="22"
            height="18"
            fill="${highlight}"
          />

          <path
            d="M12 75v20m100-20v20"
            stroke="${dark}"
            stroke-width="10"
          />

        </g>
      `;
    }
  ).join("");

  const svg = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="900"
      height="420"
      viewBox="0 0 900 420"
    >

      <rect
        width="900"
        height="420"
        fill="${light}"
      />

      <path
        d="M0 0h900v180H0z"
        fill="${mid}"
      />

      <path
        d="M0 330h900v90H0z"
        fill="${dark}"
      />

      ${beams}

      <path
        d="M0 175h900M0 205h900"
        stroke="${dark}"
        stroke-width="12"
      />

      ${machines}

      <path
        d="M0 388h900"
        stroke="${highlight}"
        stroke-width="5"
      />

    </svg>
  `;

  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg)
  );
}

/* ========================================
   NEWSLETTER INICIAL SPRAL
======================================== */

function initialProject() {

  return {

    publication: "SPRAL News",

    tagline: "Boletim interno",

    issue: "DEZ / 2026",

    frequency: "Mensal",

    logo: "",

    primary: "#d10b24",

    accent: "#d9dadd",

    secondary: "#383a3d",

    pages: [

      /* CAPA */

      page(
        "cover",
        "As novidades da nossa equipa",
        "Nesta edição reunimos notícias, iniciativas e momentos da empresa.",
        [
          item(
            "Agenda do mês",
            "Datas e iniciativas para acompanhar."
          ),

          item(
            "Segurança no trabalho",
            "Indicadores e boas práticas."
          ),

          item(
            "Notícias da empresa",
            "Projetos e pessoas em destaque."
          ),

          item(
            "Galeria de momentos",
            "Fotografias da equipa."
          )
        ]
      ),

      /* AGENDA */

      page(
        "agenda",
        "Agenda",
        "",
        [
          item(
            "Encontro de equipa",
            "Um momento para partilhar ideias."
          ),

          item(
            "Formação interna",
            "Sessão dedicada à atualização de conhecimentos."
          ),

          item(
            "Semana da segurança",
            "Atividades de sensibilização."
          ),

          item(
            "Iniciativa de bem-estar",
            "Uma oportunidade para cuidar da saúde."
          ),

          item(
            "Visita à fábrica",
            "Conheça os espaços e as equipas de produção."
          )
        ]
      ),

      /* INDICADORES */

      page(
        "metrics",
        "Segurança e Saúde no Trabalho",
        "Os indicadores ajudam a acompanhar a evolução das ações de prevenção.",
        [
          item(
            "Ações realizadas",
            "No período",
            "12"
          ),

          item(
            "Participantes",
            "Nas sessões",
            "85"
          ),

          item(
            "Observações",
            "Registadas",
            "24"
          )
        ]
      ),

      /* NOTÍCIA */

      page(
        "article",
        "Notícias da empresa",
        "Uma nova iniciativa reuniu equipas de diferentes áreas.",
        [
          item(
            "O trabalho das equipas",
            "A colaboração entre departamentos permite melhorar os processos."
          ),

          item(
            "Próximos passos",
            "Acompanhe as próximas sessões."
          )
        ]
      ),

      /* GALERIA */

      page(
        "gallery",
        "Galeria de momentos",
        "Registos das atividades desta edição.",
        [
          item(
            "Momento 1",
            "A equipa durante uma atividade."
          ),

          item(
            "Momento 2",
            "Visita às instalações."
          ),

          item(
            "Momento 3",
            "Partilha de conhecimento."
          ),

          item(
            "Momento 4",
            "Encontro entre equipas."
          )
        ]
      )

    ]

  };
}

/* ========================================
   GUARDAR NO NAVEGADOR
======================================== */

const storageKey = "editorNewsletterPaginasV1";

function normalizeProject(raw) {

  if (
    !raw ||
    !Array.isArray(raw.pages) ||
    !raw.pages.length
  ) {
    throw new Error("Projeto inválido");
  }

  const color = (value, fallback) =>
    /^#[0-9a-f]{6}$/i.test(value)
      ? value
      : fallback;

  const image = value =>
    typeof value === "string" &&
    /^data:image\/(png|jpeg|webp|gif|svg\+xml)[;,]/i.test(value)
      ? value
      : "";

  const string = value =>
    typeof value === "string"
      ? value
      : "";

  return {

    publication:
      string(raw.publication) || "Newsletter",

    tagline: string(raw.tagline),

    issue: string(raw.issue),

    frequency: string(raw.frequency),

    logo: image(raw.logo),

    primary: color(raw.primary, "#d10b24"),

    accent: color(raw.accent, "#d9dadd"),

    secondary: color(raw.secondary, "#383a3d"),

    pages: raw.pages.map(p => ({

      id: uid(),

      type: Object.hasOwn(types, p.type)
        ? p.type
        : "article",

      title: string(p.title),

      body: string(p.body),

      image: image(p.image),

      imageSize: Math.min(
        100,
        Math.max(25, Number(p.imageSize) || 100)
      ),

      imageHidden: p.imageHidden === true,

      imageFit:
        p.imageFit === "contain"
          ? "contain"
          : "cover",

      items: Array.isArray(p.items)

        ? p.items.map(i => ({

            id: uid(),

            title: string(i.title),

            body: string(i.body),

            value: string(i.value),

            image: image(i.image),

            imageSize: Math.min(
              100,
              Math.max(
                25,
                Number(i.imageSize) || 100
              )
            ),

            imageHidden: i.imageHidden === true,

            imageFit:
              i.imageFit === "contain"
                ? "contain"
                : "cover"

          }))

        : []

    }))

  };
}

let project;

try {

  const saved = localStorage.getItem(storageKey);

  project = saved
    ? normalizeProject(JSON.parse(saved))
    : initialProject();

} catch {

  project = initialProject();

}

let selected = 0;

let saveTimer;

let noticeTimer;

/* ========================================
   AVISOS
======================================== */

function notice(message) {

  $("#notice").textContent = message;

  clearTimeout(noticeTimer);

  noticeTimer = setTimeout(() => {

    $("#notice").textContent = "";

  }, 4500);

}

/* ========================================
   GUARDAR AUTOMATICAMENTE
======================================== */

function scheduleSave() {

  clearTimeout(saveTimer);

  saveTimer = setTimeout(() => {

    try {

      localStorage.setItem(
        storageKey,
        JSON.stringify(project)
      );

    } catch {

      notice(
        "Não foi possível guardar automaticamente. Use Guardar projeto."
      );

    }

  }, 350);

}

/* ========================================
   PÁGINA ATUAL
======================================== */

function current() {

  return project.pages[selected];

}

/* ========================================
   IMAGENS
======================================== */

function art(
  src,
  variant = 0,
  alt = ""
) {

  return `
    <img
      src="${escapeHTML(
        src || illustration(variant)
      )}"
      alt="${escapeHTML(alt)}"
    >
  `;

}

/* ========================================
   RODAPÉ
======================================== */

function footer(number) {

  return `
    <footer class="sheet-footer">
      ${String(number).padStart(2, "0")}
    </footer>
  `;

}

/* ========================================
   CORES DA PÁGINA
======================================== */

function sheetStyle() {

  return `
    --primary:${project.primary};
    --accent:${project.accent};
    --secondary:${project.secondary};
  `;

}

/* ========================================
   TEXTOS EDITÁVEIS
======================================== */

function editText(
  value,
  ref,
  editing
) {

  const text = escapeHTML(value);

  if (editing) {

    return `
      <span
        class="editable-text"
        contenteditable="plaintext-only"
        data-text-ref="${ref}"
        data-placeholder="Escrever texto"
      >${text}</span>
    `;

  }

  return text;

}

/* ========================================
   CONTROLAR FOTOGRAFIAS
======================================== */

function photoFrame(
  record,
  variant,
  alt,
  ref,
  editing
) {

  if (record.imageHidden && !editing) {
    return "";
  }

  const size = Math.min(
    100,
    Math.max(
      25,
      Number(record.imageSize) || 100
    )
  );

  let controls = "";

  if (editing) {

    if (record.imageHidden) {

      controls = `
        <div class="photo-placeholder">

          <button
            type="button"
            data-photo-action="pick"
          >
            + Adicionar fotografia
          </button>

        </div>
      `;

    } else {

      controls = `
        <div class="photo-tools">

          <button
            type="button"
            data-photo-action="pick"
            title="Substituir imagem"
          >
            Trocar
          </button>

          <button
            type="button"
            data-photo-action="smaller"
            title="Diminuir imagem"
          >
            −
          </button>

          <button
            type="button"
            data-photo-action="larger"
            title="Aumentar imagem"
          >
            +
          </button>

          <button
            type="button"
            data-photo-action="fit"
            title="Ajustar fotografia"
          >
            Ajustar
          </button>

          <button
            type="button"
            data-photo-action="remove"
            title="Excluir imagem"
          >
            ×
          </button>

        </div>

        <button
          type="button"
          class="photo-resize"
          data-photo-action="resize"
          title="Arraste para redimensionar"
          aria-label="Arraste para redimensionar"
        >
          ⤢
        </button>
      `;

    }

  }

  const fit =
    record.imageFit === "contain"
      ? "contain"
      : "cover";

  return `
    <div

      class="photo-frame
      ${record.imageHidden ? "photo-empty" : ""}"

      ${editing
        ? `data-photo-ref="${ref}"`
        : ""
      }

      style="
        width:${size}%;
        --photo-scale:${size / 100};
        --photo-fit:${fit};
      "

    >

      ${record.imageHidden
        ? ""
        : art(record.image, variant, alt)
      }

      ${controls}

    </div>
  `;

}

/* ========================================
   LOGÓTIPO
======================================== */

function brand(editing) {

  return `
    <div class="brand-mark">

      ${project.logo
        ? art(project.logo, 0, "Logótipo")
        : ""
      }

      <span>

        ${editText(
          project.publication,
          "project:publication",
          editing
        )}

      </span>

    </div>
  `;

}

/* ========================================
   FOTOGRAFIA COM LEGENDA
======================================== */

function figure(
  entry,
  variant,
  index,
  editing
) {

  if (entry.imageHidden && !editing) {
    return "";
  }

  return `
    <figure>

      ${photoFrame(
        entry,
        variant,
        entry.title,
        String(index),
        editing
      )}

      <figcaption class="photo-caption">

        ${editText(
          entry.title,
          `item:${index}:title`,
          editing
        )}

        ${entry.body || editing
          ? " · " +
            editText(
              entry.body,
              `item:${index}:body`,
              editing
            )
          : ""
        }

      </figcaption>

    </figure>
  `;

}

/* ========================================
   GERAR PÁGINAS DA NEWSLETTER
======================================== */

function renderSheet(
  p,
  index,
  editing = false
) {

  const title = editText(
    p.title,
    "page:title",
    editing
  );

  const body = editText(
    p.body,
    "page:body",
    editing
  );

  let content = "";

  /* ========================================
     CAPA
  ======================================== */

  if (p.type === "cover") {

    const tiles = p.items
      .slice(0, 2)
      .map((i, n) =>
        figure(i, n + 1, n, editing)
      )
      .join("");

    const contents = p.items
      .map((i, n) => `

        <div class="index-entry">

          <b>
            ${String(n + 1).padStart(2, "0")}.
          </b>

          ${editText(
            i.title,
            `item:${n}:title`,
            editing
          )}

        </div>

      `)
      .join("");

    content = `

      <header class="cover-top">

        <div class="cover-title">

          ${project.logo
            ? art(project.logo, 0, "Logótipo")
            : ""
          }

          <h1>

            ${editText(
              project.publication,
              "project:publication",
              editing
            )}

          </h1>

          <p>

            ${editText(
              project.tagline,
              "project:tagline",
              editing
            )}

          </p>

        </div>

        <div class="issue">

          ${editText(
            project.issue,
            "project:issue",
            editing
          )}

          <small>

            ● ${editText(
              project.frequency,
              "project:frequency",
              editing
            )}

          </small>

        </div>

      </header>

      ${p.imageHidden && !editing
        ? ""
        : `
          <div class="cover-hero">

            ${photoFrame(
              p,
              0,
              "Imagem de capa",
              "page",
              editing
            )}

          </div>
        `
      }

      <div class="cover-bottom sheet-main">

        <div class="cover-lead">

          <h2>${title}</h2>

          <p>${body}</p>

          <div class="cover-tiles">
            ${tiles}
          </div>

        </div>

        <aside class="cover-index">
          ${contents}
        </aside>

      </div>

    `;

  } else {

    const header = `
      <header class="section-band">
        ${title}
      </header>
    `;

    /* ========================================
       AGENDA
    ======================================== */

    if (p.type === "agenda") {

      content = header + `

        <main class="sheet-main page-content">

          ${p.body || editing
            ? `<p>${body}</p>`
            : ""
          }

          ${p.items.map((i, n) => `

            <article class="story">

              ${i.imageHidden && !editing
                ? ""
                : `
                  <figure>

                    ${photoFrame(
                      i,
                      n,
                      i.title,
                      String(n),
                      editing
                    )}

                  </figure>
                `
              }

              <h3>

                ${editText(
                  i.title,
                  `item:${n}:title`,
                  editing
                )}

              </h3>

              <p>

                ${editText(
                  i.body,
                  `item:${n}:body`,
                  editing
                )}

              </p>

            </article>

          `).join("")}

        </main>

      `;

    }

    /* ========================================
       INDICADORES
    ======================================== */

    else if (p.type === "metrics") {

      content = header + `

        <main class="sheet-main page-content">

          <p>${body}</p>

          <div class="metric-panel">

            <div class="metric-grid">

              ${p.items.map((i, n) => `

                <div class="metric-card">

                  <b>

                    ${editText(
                      i.title,
                      `item:${n}:title`,
                      editing
                    )}

                  </b>

                  <strong>

                    ${editText(
                      i.value,
                      `item:${n}:value`,
                      editing
                    )}

                  </strong>

                  ${editText(
                    i.body,
                    `item:${n}:body`,
                    editing
                  )}

                </div>

              `).join("")}

            </div>

            ${photoFrame(
              p,
              2,
              "Imagem dos indicadores",
              "page",
              editing
            )}

          </div>

        </main>

      `;

    }

    /* ========================================
       GALERIA
    ======================================== */

    else if (p.type === "gallery") {

      content = header + `

        <main class="sheet-main page-content">

          <p class="gallery-intro">
            ${body}
          </p>

          <div class="gallery-grid">

            ${p.items.map((i, n) =>
              figure(i, n, n, editing)
            ).join("")}

          </div>

        </main>

      `;

    }

    /* ========================================
       NOTÍCIA
    ======================================== */

    else {

      content = header + `

        <main class="sheet-main page-content">

          <div class="article-lead">

            <div>

              ${brand(editing)}

              <h2>${title}</h2>

              <p>${body}</p>

            </div>

            ${photoFrame(
              p,
              1,
              "Imagem da notícia",
              "page",
              editing
            )}

          </div>

          <div class="article-stories">

            ${p.items.map((i, n) => `

              <article class="story">

                ${i.imageHidden && !editing
                  ? ""
                  : `
                    <figure>

                      ${photoFrame(
                        i,
                        n + 1,
                        i.title,
                        String(n),
                        editing
                      )}

                    </figure>
                  `
                }

                <h3>

                  ${editText(
                    i.title,
                    `item:${n}:title`,
                    editing
                  )}

                </h3>

                <p>

                  ${editText(
                    i.body,
                    `item:${n}:body`,
                    editing
                  )}

                </p>

              </article>

            `).join("")}

          </div>

        </main>

      `;

    }

  }

  return `

    <article
      class="sheet"
      style="${sheetStyle()}"
    >

      ${content}

      ${footer(index + 1)}

    </article>

  `;

}

/* ========================================
   REDIMENSIONAR PRÉ-VISUALIZAÇÃO
======================================== */

function resizePreview() {

  const preview = $("#preview");

  const styles = getComputedStyle(preview);

  const available =
    preview.clientWidth -
    parseFloat(styles.paddingLeft) -
    parseFloat(styles.paddingRight);

  const stack = $("#paper-stack");

  const scale = Math.min(
    1,
    available / (210 * 96 / 25.4)
  );

  stack.style.transform =
    `scale(${scale})`;

  $("#paper-wrap").style.width =
    `${210 * 96 / 25.4 * scale}px`;

  $("#paper-wrap").style.height =
    `${stack.offsetHeight * scale}px`;

}

/* ========================================
   MOSTRAR PÁGINA
======================================== */

function renderPreview() {

  $("#paper-stack").innerHTML =
    renderSheet(
      current(),
      selected,
      true
    );

  $("#page-counter").textContent =
    `Página ${selected + 1} de ${project.pages.length}`;

  const sheet =
    $("#paper-stack .sheet");

  const main =
    sheet.querySelector(".sheet-main");

  const overflow =
    sheet.scrollHeight >
      sheet.clientHeight + 2 ||

    (
      main &&
      main.scrollHeight >
        main.clientHeight + 2
    );

  $("#overflow-warning").hidden = !overflow;

  resizePreview();

}

/* ========================================
   LISTA DE PÁGINAS
======================================== */

function renderList() {

  $("#page-list").innerHTML =
    project.pages.map((p, index) => `

      <button

        type="button"

        data-page="${index}"

        class="${index === selected
          ? "active"
          : ""
        }"

      >

        ${String(index + 1).padStart(2, "0")}

        · ${escapeHTML(types[p.type])}

        · ${escapeHTML(p.title)}

      </button>

    `).join("");

}

/* ========================================
   CAMPOS DE TEXTO
======================================== */

function field(
  label,
  value,
  key,
  multiline = false,
  itemIndex = ""
) {

  const attrs = `
    data-key="${key}"
    data-item="${itemIndex}"
  `;

  return `

    <label>

      ${label}

      ${multiline

        ? `
          <textarea ${attrs}>${escapeHTML(value)}</textarea>
        `

        : `
          <input
            type="text"
            ${attrs}
            value="${escapeHTML(value)}"
          >
        `

      }

    </label>

  `;

}

/* ========================================
   CAMPO PARA IMAGENS
======================================== */

function photoField(
  label,
  itemIndex = ""
) {

  return `

    <label>

      ${label}

      <input
        type="file"
        accept="image/*"
        data-photo="${itemIndex}"
      >

    </label>

    <button
      type="button"
      class="small"
      data-clear-photo="${itemIndex}"
    >
      Remover imagem
    </button>

  `;

}

/* ========================================
   PAINEL DE EDIÇÃO
======================================== */

function renderEditor() {

  const p = current();

  const options = Object.entries(types)
    .map(([key, label]) => `

      <option

        value="${key}"

        ${key === p.type
          ? "selected"
          : ""
        }

      >

        ${label}

      </option>

    `).join("");

  $("#page-editor").innerHTML = `

    <h2>Editar página</h2>

    <div class="page-actions">

      <button
        class="small"
        data-action="up"
        type="button"
      >
        ↑
      </button>

      <button
        class="small"
        data-action="down"
        type="button"
      >
        ↓
      </button>

      <button
        class="small"
        data-action="delete"
        type="button"
      >
        Eliminar página
      </button>

    </div>

    <label>

      Tipo de página

      <select id="page-type">
        ${options}
      </select>

    </label>

    ${field(
      p.type === "cover"
        ? "Título da notícia principal"
        : "Título",

      p.title,

      "title"
    )}

    ${field(
      "Texto",
      p.body,
      "body",
      true
    )}

    ${p.type !== "agenda" &&
      p.type !== "gallery"

      ? photoField("Imagem principal")

      : ""
    }

    <div class="section-heading item-heading">

      <h2>Itens</h2>

      <button
        class="small"
        data-action="add-item"
        type="button"
      >
        + Item
      </button>

    </div>

    ${p.items.map((i, n) => `

      <div class="edit-item">

        <h3>Item ${n + 1}</h3>

        ${field(
          "Título",
          i.title,
          "title",
          false,
          n
        )}

        ${field(
          "Texto / legenda",
          i.body,
          "body",
          true,
          n
        )}

        ${p.type === "metrics"

          ? field(
              "Valor",
              i.value,
              "value",
              false,
              n
            )

          : ""
        }

        ${p.type !== "metrics"

          ? photoField("Imagem", n)

          : ""
        }

        <div class="page-actions">

          <button
            class="small"
            type="button"
            data-action="item-up"
            data-index="${n}"
          >
            ↑
          </button>

          <button
            class="small"
            type="button"
            data-action="item-down"
            data-index="${n}"
          >
            ↓
          </button>

          <button
            class="small"
            type="button"
            data-action="remove-item"
            data-index="${n}"
          >
            Eliminar
          </button>

        </div>

      </div>

    `).join("")}

  `;

}

/* ========================================
   ATUALIZAR INTERFACE
======================================== */

function renderAll() {

  renderList();

  renderEditor();

  renderPreview();

}

function syncIdentity() {

  $("#publication").value =
    project.publication;

  $("#tagline").value =
    project.tagline;

  $("#issue").value =
    project.issue;

  $("#frequency").value =
    project.frequency;

  $("#primary-color").value =
    project.primary;

  $("#accent-color").value =
    project.accent;

  $("#secondary-color").value =
    project.secondary;

}

function changed() {

  renderList();

  renderPreview();

  scheduleSave();

}

/* ========================================
   EDITAR IDENTIDADE
======================================== */

$("#publication").addEventListener(
  "input",
  e => {

    project.publication = e.target.value;

    changed();

  }
);

for (
  const key of [
    "tagline",
    "issue",
    "frequency"
  ]
) {

  $("#" + key).addEventListener(
    "input",
    e => {

      project[key] = e.target.value;

      changed();

    }
  );

}

/* ========================================
   ALTERAR CORES
======================================== */

for (
  const [selector, key] of [

    ["#primary-color", "primary"],

    ["#accent-color", "accent"],

    ["#secondary-color", "secondary"]

  ]
) {

  $(selector).addEventListener(
    "input",
    e => {

      project[key] = e.target.value;

      changed();

    }
  );

}

/* ========================================
   LER FOTOGRAFIAS
======================================== */

function readImage(file) {

  return new Promise((resolve, reject) => {

    if (
      !file ||
      !file.type.startsWith("image/")
    ) {

      reject(
        new Error("Imagem inválida")
      );

      return;

    }

    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {

      const img = new Image();

      img.onerror = reject;

      img.onload = () => {

        const ratio = Math.min(
          1,
          1500 / Math.max(
            img.width,
            img.height
          )
        );

        const canvas =
          document.createElement("canvas");

        canvas.width = Math.max(
          1,
          Math.round(img.width * ratio)
        );

        canvas.height = Math.max(
          1,
          Math.round(img.height * ratio)
        );

        const ctx =
          canvas.getContext("2d");

        ctx.drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        resolve(

          canvas.toDataURL(

            file.type === "image/png"
              ? "image/png"
              : "image/jpeg",

            0.85

          )

        );

      };

      img.src = reader.result;

    };

    reader.readAsDataURL(file);

  });

}

/* ========================================
   EDIÇÃO DIRETA DOS TEXTOS
======================================== */

const preview = $("#paper-stack");

function textTarget(ref) {

  const [
    scope,
    key,
    field
  ] = ref.split(":");

  if (

    scope === "project" &&

    [
      "publication",
      "tagline",
      "issue",
      "frequency"
    ].includes(key)

  ) {

    return [
      project,
      key
    ];

  }

  if (

    scope === "page" &&

    [
      "title",
      "body"
    ].includes(key)

  ) {

    return [
      current(),
      key
    ];

  }

  if (

    scope === "item" &&

    [
      "title",
      "body",
      "value"
    ].includes(field)

  ) {

    const target =
      current().items[Number(key)];

    if (target) {

      return [
        target,
        field
      ];

    }

  }

  return null;

}

/* ========================================
   ESCREVER DIRETAMENTE NA PÁGINA
======================================== */

preview.addEventListener(
  "input",
  e => {

    const element =
      e.target.closest("[data-text-ref]");

    if (!element) return;

    const ref =
      element.dataset.textRef;

    const target =
      textTarget(ref);

    if (!target) return;

    const value =
      element.innerText.replace(/\r/g, "");

    target[0][target[1]] = value;

    for (

      const other of

      preview.querySelectorAll(
        "[data-text-ref]"
      )

    ) {

      if (

        other !== element &&

        other.dataset.textRef === ref

      ) {

        other.textContent = value;

      }

    }

    if (ref.startsWith("project:")) {

      syncIdentity();

    }

    renderList();

    scheduleSave();

    resizePreview();

  }
);

preview.addEventListener(
  "focusout",
  e => {

    if (

      e.target.closest("[data-text-ref]")

    ) {

      renderEditor();

    }

  }
);

preview.addEventListener(
  "keydown",
  e => {

    const element =
      e.target.closest("[data-text-ref]");

    if (

      element &&

      e.key === "Enter" &&

      !element.dataset.textRef.endsWith(
        ":body"
      )

    ) {

      e.preventDefault();

      element.blur();

    }

  }
);

/* ========================================
   ENCONTRAR FOTOGRAFIA
======================================== */

function photoTarget(
  ref,
  p = current()
) {

  return ref === "page"

    ? p

    : p.items[Number(ref)];

}

/* ========================================
   COLOCAR FOTOGRAFIA
======================================== */

async function setPhoto(
  target,
  file
) {

  try {

    target.image =
      await readImage(file);

    target.imageHidden = false;

    target.imageSize = 100;

    target.imageFit = "cover";

    changed();

    renderEditor();

  } catch {

    notice(
      "Não foi possível carregar a imagem."
    );

  }

}

/* ========================================
   ESCOLHER FOTOGRAFIA
======================================== */

function choosePhoto(target) {

  const input =
    document.createElement("input");

  input.type = "file";

  input.accept = "image/*";

  input.onchange = () => {

    if (input.files[0]) {

      setPhoto(
        target,
        input.files[0]
      );

    }

  };

  input.click();

}

/* ========================================
   BOTÕES DAS FOTOGRAFIAS
======================================== */

preview.addEventListener(
  "click",
  e => {

    const button =
      e.target.closest(
        "[data-photo-action]"
      );

    if (!button) return;

    const frame =
      button.closest(
        "[data-photo-ref]"
      );

    const target =
      photoTarget(
        frame.dataset.photoRef
      );

    if (!target) return;

    const action =
      button.dataset.photoAction;

    /* TROCAR */

    if (action === "pick") {

      choosePhoto(target);

      return;

    }

    /* REDIMENSIONAR */

    if (action === "resize") {
      return;
    }

    /* EXCLUIR */

    if (action === "remove") {

      target.image = "";

      target.imageHidden = true;

    }

    /* AJUSTAR */

    if (action === "fit") {

      target.imageFit =
        target.imageFit === "contain"

          ? "cover"

          : "contain";

    }

    /* AUMENTAR E DIMINUIR */

    if (

      action === "smaller" ||

      action === "larger"

    ) {

      const offset =
        action === "larger"
          ? 10
          : -10;

      target.imageSize = Math.min(

        100,

        Math.max(
          25,
          (target.imageSize || 100) + offset
        )

      );

    }

    changed();

    renderEditor();

  }
);

/* ========================================
   REDIMENSIONAR COM O RATO
======================================== */

preview.addEventListener(
  "pointerdown",
  e => {

    const handle =
      e.target.closest(
        '[data-photo-action="resize"]'
      );

    if (!handle) return;

    e.preventDefault();

    const frame =
      handle.closest(
        "[data-photo-ref]"
      );

    const target =
      photoTarget(
        frame.dataset.photoRef
      );

    if (!target) return;

    const initialSize =
      target.imageSize || 100;

    const fullWidth =
      frame.getBoundingClientRect().width /
      (initialSize / 100);

    const startX = e.clientX;

    handle.setPointerCapture(
      e.pointerId
    );

    function drag(event) {

      const difference =
        event.clientX - startX;

      const size = Math.round(

        Math.min(

          100,

          Math.max(

            25,

            initialSize +

            difference /
            fullWidth * 100

          )

        )

      );

      target.imageSize = size;

      frame.style.width =
        size + "%";

      frame.style.setProperty(
        "--photo-scale",
        size / 100
      );

      resizePreview();

    }

    function finish() {

      handle.removeEventListener(
        "pointermove",
        drag
      );

      handle.removeEventListener(
        "pointerup",
        finish
      );

      handle.removeEventListener(
        "pointercancel",
        finish
      );

      changed();

      renderEditor();

    }

    handle.addEventListener(
      "pointermove",
      drag
    );

    handle.addEventListener(
      "pointerup",
      finish
    );

    handle.addEventListener(
      "pointercancel",
      finish
    );

  }
);

/* ========================================
   ARRASTAR FOTOGRAFIAS
======================================== */

function clearDropHighlight() {

  document
    .querySelectorAll(".drop-active")
    .forEach(el => {

      el.classList.remove(
        "drop-active"
      );

    });

}

function isFileDrag(e) {

  return Array.from(

    e.dataTransfer?.types || []

  ).includes("Files");

}

/* ========================================
   DESTACAR ÁREA DE DROP
======================================== */

preview.addEventListener(
  "dragover",
  e => {

    if (!isFileDrag(e)) return;

    e.preventDefault();

    clearDropHighlight();

    const frame =
      e.target.closest(
        "[data-photo-ref]"
      );

    (frame || preview)
      .classList.add("drop-active");

  }
);

preview.addEventListener(
  "dragleave",
  e => {

    if (
      !preview.contains(e.relatedTarget)
    ) {

      clearDropHighlight();

    }

  }
);

/* ========================================
   SOLTAR FOTOGRAFIAS
======================================== */

preview.addEventListener(
  "drop",
  async e => {

    if (!isFileDrag(e)) return;

    e.preventDefault();

    clearDropHighlight();

    const files = Array.from(

      e.dataTransfer.files

    ).filter(file =>

      file.type.startsWith("image/")

    );

    if (!files.length) {

      notice(
        "Escolha um ficheiro de imagem."
      );

      return;

    }

    const p = current();

    const frame =
      e.target.closest(
        "[data-photo-ref]"
      );

    /* SUBSTITUIR IMAGEM EXISTENTE */

    if (frame) {

      await setPhoto(

        photoTarget(
          frame.dataset.photoRef,
          p
        ),

        files[0]

      );

      return;

    }

    /* CRIAR ITENS NA GALERIA OU AGENDA */

    if (

      p.type === "gallery" ||

      p.type === "agenda"

    ) {

      for (const file of files) {

        try {

          const image =
            await readImage(file);

          const entry = item(

            file.name.replace(
              /\.[^.]+$/,
              ""
            )

          );

          entry.image = image;

          p.items.push(entry);

        } catch {

          notice(
            "Não foi possível carregar uma das imagens."
          );

        }

      }

      changed();

      renderEditor();

    } else {

      await setPhoto(
        p,
        files[0]
      );

    }

  }
);

/* ========================================
   CARREGAR LOGÓTIPO SPRAL
======================================== */

$("#logo-file").addEventListener(
  "change",
  async e => {

    const file =
      e.target.files[0];

    if (!file) return;

    try {

      project.logo =
        await readImage(file);

      changed();

    } catch {

      notice(
        "Não foi possível carregar o logótipo."
      );

    }

    e.target.value = "";

  }
);

/* ========================================
   REMOVER LOGÓTIPO
======================================== */

$("#clear-logo").onclick = () => {

  project.logo = "";

  changed();

};

/* ========================================
   SELECIONAR PÁGINA
======================================== */

$("#page-list").onclick = e => {

  const button =
    e.target.closest(
      "[data-page]"
    );

  if (!button) return;

  selected =
    Number(button.dataset.page);

  renderAll();

};

/* ========================================
   ADICIONAR PÁGINA
======================================== */

$("#add-page").onclick = () => {

  project.pages.push(

    page(
      "article",
      "Nova notícia",
      "",
      [
        item("Novo item")
      ]
    )

  );

  selected =
    project.pages.length - 1;

  renderAll();

  scheduleSave();

};

/* ========================================
   EDITAR CAMPOS LATERAIS
======================================== */

$("#page-editor").addEventListener(
  "input",
  e => {

    const key =
      e.target.dataset.key;

    if (!key) return;

    const n =
      e.target.dataset.item;

    const target =
      n === ""

        ? current()

        : current().items[Number(n)];

    if (target) {

      target[key] =
        e.target.value;

      changed();

    }

  }
);

/* ========================================
   ALTERAR TIPO DE PÁGINA E IMAGENS
======================================== */

$("#page-editor").addEventListener(
  "change",
  async e => {

    if (
      e.target.id === "page-type"
    ) {

      current().type =
        e.target.value;

      renderAll();

      scheduleSave();

      return;

    }

    if (
      e.target.dataset.photo === undefined
    ) {

      return;

    }

    const file =
      e.target.files[0];

    if (!file) return;

    const p = current();

    const n =
      e.target.dataset.photo;

    const target =
      n === ""

        ? p

        : p.items[Number(n)];

    try {

      target.image =
        await readImage(file);

      target.imageHidden = false;

      target.imageSize = 100;

      target.imageFit = "cover";

      changed();

    } catch {

      notice(
        "Não foi possível carregar a imagem."
      );

    }

    e.target.value = "";

  }
);

/* ========================================
   MOVER PÁGINAS E ITENS
======================================== */

function move(
  array,
  index,
  offset
) {

  const next =
    index + offset;

  if (

    next < 0 ||

    next >= array.length

  ) {

    return index;

  }

  [
    array[index],
    array[next]
  ] = [

    array[next],
    array[index]

  ];

  return next;

}

/* ========================================
   AÇÕES DO EDITOR
======================================== */

$("#page-editor").onclick = e => {

  const button =
    e.target.closest("button");

  if (!button) return;

  const p = current();

  /* REMOVER IMAGEM */

  if (

    button.dataset.clearPhoto !== undefined

  ) {

    const n =
      button.dataset.clearPhoto;

    const target =
      n === ""

        ? p

        : p.items[Number(n)];

    target.image = "";

    target.imageHidden = true;

  } else {

    const action =
      button.dataset.action;

    const n =
      Number(button.dataset.index);

    /* MOVER PÁGINA */

    if (

      action === "up" ||

      action === "down"

    ) {

      selected = move(

        project.pages,

        selected,

        action === "up"
          ? -1
          : 1

      );

    }

    /* ELIMINAR PÁGINA */

    if (action === "delete") {

      if (
        project.pages.length === 1
      ) {

        notice(
          "Mantenha pelo menos uma página."
        );

        return;

      }

      if (

        !confirm(
          "Eliminar esta página?"
        )

      ) {

        return;

      }

      project.pages.splice(
        selected,
        1
      );

      selected = Math.min(

        selected,

        project.pages.length - 1

      );

    }

    /* ADICIONAR ITEM */

    if (
      action === "add-item"
    ) {

      p.items.push(
        item("Novo item")
      );

    }

    /* ELIMINAR ITEM */

    if (
      action === "remove-item"
    ) {

      p.items.splice(
        n,
        1
      );

    }

    /* MOVER ITEM */

    if (

      action === "item-up" ||

      action === "item-down"

    ) {

      move(

        p.items,

        n,

        action === "item-up"
          ? -1
          : 1

      );

    }

  }

  renderAll();

  scheduleSave();

};

/* ========================================
   DESCARREGAR FICHEIROS
======================================== */

function download(
  name,
  contents,
  type
) {

  const url =
    URL.createObjectURL(

      new Blob(
        [contents],
        { type }
      )

    );

  const a =
    document.createElement("a");

  a.href = url;

  a.download = name;

  a.click();

  setTimeout(() => {

    URL.revokeObjectURL(url);

  }, 1000);

}

/* ========================================
   GUARDAR PROJETO
======================================== */

$("#save").onclick = () => {

  download(

    "newsletter-projeto.json",

    JSON.stringify(
      project,
      null,
      2
    ),

    "application/json"

  );

};

/* ========================================
   ABRIR PROJETO
======================================== */

$("#import").onchange = async e => {

  const file =
    e.target.files[0];

  if (!file) return;

  try {

    const imported =
      normalizeProject(

        JSON.parse(
          await file.text()
        )

      );

    if (

      !confirm(

        "Abrir este projeto e substituir a edição atual?"

      )

    ) {

      return;

    }

    project = imported;

    selected = 0;

    syncIdentity();

    renderAll();

    scheduleSave();

  } catch {

    notice(
      "O ficheiro não é um projeto de newsletter válido."
    );

  } finally {

    e.target.value = "";

  }

};

/* ========================================
   GERAR TODAS AS PÁGINAS
======================================== */

function allSheets() {

  return project.pages

    .map((p, index) =>

      renderSheet(
        p,
        index,
        false
      )

    )

    .join("");

}

/* ========================================
   VERIFICAR ESPAÇO DAS PÁGINAS
======================================== */

function hasOverflow() {

  const measure =
    document.createElement("div");

  measure.style.cssText = `

    position:absolute;

    left:-10000px;

    top:0;

    visibility:hidden;

    width:210mm;

  `;

  measure.innerHTML =
    allSheets();

  document.body.appendChild(
    measure
  );

  const overflowing = Array.from(

    measure.querySelectorAll(
      ".sheet"
    )

  ).some(s => {

    const main =
      s.querySelector(
        ".sheet-main"
      );

    return (

      s.scrollHeight >
        s.clientHeight + 2 ||

      (
        main &&
        main.scrollHeight >
          main.clientHeight + 2
      )

    );

  });

  measure.remove();

  return overflowing;

}

/* ========================================
   CARREGAR CSS PARA EXPORTAÇÃO
======================================== */

async function loadStyles() {

  const sheet =
    $("#app-styles").sheet;

  try {

    return Array.from(

      sheet.cssRules,

      rule => rule.cssText

    ).join("\n");

  } catch {

    const response =
      await fetch("style.css");

    if (!response.ok) {

      throw new Error(
        "CSS indisponível"
      );

    }

    return response.text();

  }

}

/* ========================================
   EXPORTAR NEWSLETTER EM HTML
======================================== */

$("#export-html").onclick =
  async () => {

    if (

      hasOverflow() &&

      !confirm(

        "Há páginas com conteúdo a ultrapassar o espaço. Exportar mesmo assim?"

      )

    ) {

      return;

    }

    let css;

    try {

      css =
        await loadStyles();

    } catch {

      notice(

        "Para exportar HTML, abra o editor com Live Server no VS Code."

      );

      return;

    }

    const html = `

      <!doctype html>

      <html lang="pt-PT">

      <head>

        <meta charset="utf-8">

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        >

        <title>

          ${escapeHTML(
            project.publication
          )}

        </title>

        <style>

          ${css}

        </style>

      </head>

      <body class="newsletter-export">

        ${allSheets()}

      </body>

      </html>

    `;

    download(

      "newsletter.html",

      html,

      "text/html;charset=utf-8"

    );

  };

/* ========================================
   IMPRIMIR OU GUARDAR PDF
======================================== */

$("#print").onclick = () => {

  if (hasOverflow()) {

    notice(

      "Há páginas com conteúdo a mais. Reduza o texto ou divida-o antes de imprimir."

    );

    return;

  }

  const printArea =
    document.createElement("div");

  printArea.id =
    "print-pages";

  printArea.innerHTML =
    allSheets();

  document.body.appendChild(
    printArea
  );

  window.print();

  printArea.remove();

};

/* ========================================
   INICIAR A APLICAÇÃO
======================================== */

syncIdentity();

renderAll();

new ResizeObserver(

  resizePreview

).observe(

  $("#preview")

);