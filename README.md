# RoomFinder

Sitio web responsivo de RoomCo donde estudiantes universitarios encuentran habitaciones cerca de su campus y anfitriones las publican.

## Tecnologías
- HTML5
- CSS3
- JavaScript
- API de Claude (asistente), mediante una función de Netlify
- Netlify (despliegue)

## Cómo trabajar
Lee [SPEC.md](SPEC.md). Cada integrante trabaja en su rama `feature/s2-…` creada desde `develop`, y vuelve a `develop` con un Pull Request revisado por un compañero. El reparto del Sprint 2 está en [docs/sprint2/](docs/sprint2/README.md).

## Probar en local
El asistente necesita la función de Netlify, así que no basta con abrir el HTML:

```bash
cp .env.example .env          # y pon tu ANTHROPIC_API_KEY
npx netlify dev               # abre http://localhost:8888
```

El resto del sitio funciona también abriendo los HTML directamente o con Live Server.
