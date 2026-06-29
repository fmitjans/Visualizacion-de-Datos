# NASA Astronauts — Visualización

Visualización interactiva en D3.js del anuario de astronautas de la NASA. Cada
círculo representa a un astronauta: puedes agruparlos por género, servicio
militar o país, resaltar los distintos programas espaciales y hacer clic en
cualquier astronauta para ver su biografía.

Este proyecto fue llevado a cabo el año 2021 para el ramo IIC2026 - Visualización de Información, y quedó en el Salón de la Fama del semestre:
https://puc-infovis.github.io/version-2021/salon_de_la_fama.html

## Contenido del proyecto

- `main.html` — página principal (punto de entrada).
- `main.js` — lógica de la visualización con D3.js.
- `style.css` — estilos de la página.
- `astronautas2.csv` — conjunto de datos de astronautas que se muestra.
- `astronauts.csv` — datos originales sin procesar.
- `procesamiento.ipynb` — notebook de Jupyter usado para limpiar y preparar los datos.
- `informe.html`, `main.html`, `style2.css` — archivos auxiliares del informe.
- `server.py` — pequeño servidor local para ejecutar el proyecto.

## Requisitos

- Python 3 (ya viene instalado en macOS y en la mayoría de distribuciones Linux;
  en Windows se puede descargar desde [python.org](https://www.python.org/downloads/)).
- Conexión a internet la primera vez, ya que D3.js se carga desde un CDN.

## Cómo ejecutarlo

> La página lee `astronautas2.csv` con `d3.csv()`, algo que los navegadores
> bloquean al abrir el archivo directamente (`file://`). Por eso es necesario
> servirlo por HTTP, que es justo lo que hace `server.py`.

Desde esta carpeta, ejecuta:

```bash
python3 server.py
```

El navegador se abrirá automáticamente en <http://localhost:8000/main.html>.
Para detener el servidor, pulsa `Ctrl+C` en la terminal.

Si quieres usar otro puerto:

```bash
python3 server.py 9000
```

## Créditos

Hecho por Felipe Mitjans Prieto — felipemitjansp@gmail.com
Datos de <https://www.kaggle.com/nasa/astronaut-yearbook>
