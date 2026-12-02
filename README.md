# RoomFinder

Sitio web responsivo de RoomCo donde estudiantes universitarios encuentran habitaciones cerca de su campus y anfitriones las publican.

## Tecnologías
- HTML5
- CSS3
- JavaScript
- API de Claude (asistente), mediante una función de Netlify
- Google Maps JavaScript API (mapa de demanda)
- Netlify (despliegue)

## Cómo trabajar
Lee [SPEC.md](SPEC.md): estructura, contrato de datos y reglas del código. Cada cambio se hace en una rama `feature/…` creada desde `develop` y vuelve a `develop` con un Pull Request revisado.

## Probar en local
El asistente necesita la función de Netlify, así que no basta con abrir el HTML:

```bash
cp .env.example .env          # y pon tu ANTHROPIC_API_KEY y tu GOOGLE_MAPS_KEY
npx netlify dev               # abre http://localhost:8888
```

El resto del sitio funciona también abriendo los HTML directamente o con Live Server.
