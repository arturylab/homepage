# homepage

Página principal de **arturylab.dev**. Es una pantalla partida en dos accesos
directos a los portafolios existentes:

- **Izquierda (ES)** → [portafolio.arturylab.dev](https://portafolio.arturylab.dev)
- **Derecha (EN)** → [portfolio.arturylab.dev](https://portfolio.arturylab.dev)

No aloja contenido propio: es un selector de idioma con un elemento visual
distintivo (un pequeño clúster de nanoaleación binaria animado, inspirado en
la tesis doctoral del autor) en el punto donde se unen ambos paneles.

## Estructura del proyecto

```
homepage/
├── index.html              # Marcado principal
├── assets/
│   ├── css/
│   │   └── style.css       # Animaciones y detalles que Tailwind no cubre
│   └── js/
│       ├── tailwind.config.js  # Configuración del tema de Tailwind (CDN)
│       └── main.js             # Parallax del clúster + navegación con teclado
├── CNAME                   # Dominio personalizado para GitHub Pages
├── LICENSE
├── .gitignore
└── README.md
```

## Stack

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) (vía CDN — sin paso de build)
- CSS puro para animaciones específicas
- JavaScript vanilla (sin dependencias ni frameworks)
- Tipografías: Space Grotesk, Inter y JetBrains Mono (Google Fonts)

## Desarrollo local

No requiere instalación ni build. Basta con abrir `index.html` en el
navegador, o servirlo con cualquier servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Despliegue en GitHub Pages

1. Sube este repositorio a GitHub con el nombre `homepage` (o el que
   prefieras).
2. En **Settings → Pages**, selecciona la rama `main` y la carpeta raíz
   (`/`) como fuente.
3. El archivo `CNAME` ya apunta a `arturylab.dev`; configura el registro
   DNS del dominio (registros `A`/`ALIAS` hacia GitHub Pages o `CNAME` si
   usas un subdominio) según la
   [documentación oficial de GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
4. Marca la casilla **Enforce HTTPS** una vez que el certificado esté
   disponible.

## Licencia

MIT — ver [`LICENSE`](./LICENSE).
