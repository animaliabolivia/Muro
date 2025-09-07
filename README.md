# Mi Proyecto - Galería con GitHub Pages + Bootstrap

Sitio estático con:
- Bootstrap (CDN)
- Lista de thumbnails
- Buscador por título
- Detalle por `id`
- Datos cargados desde `data/thumbnails.json`

## Estructura
```
.
├── index.html
├── thumbnail.html
├── js/
│   └── app.js
├── data/
│   └── thumbnails.json
└── img/
```

## Publicación en GitHub Pages
1. Sube todo el contenido del proyecto a tu repositorio.
2. Ve a **Settings → Pages** y activa GitHub Pages para la rama (por ejemplo `main`) y carpeta `/root`.
3. Accede a `https://<tu-usuario>.github.io/<tu-repo>/`.

> Nota: Si usas imágenes locales, colócalas en `img/` y ajusta los paths del JSON.
