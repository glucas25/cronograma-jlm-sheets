# Cronogramas institucionales JLM

Sitio estático para visualizar el cronograma escolar, los momentos cívicos y documentos de la Unidad Educativa Fiscal Juan León Mera.

## Vista de demostración

Si una dirección de Google Sheets no está configurada, la página muestra automáticamente datos de ejemplo para que se puedan probar las tres pestañas, incluso en GitHub Pages. Los datos se encuentran en `mockData` dentro de `script.js`; son ficticios y no representan información institucional real.

La demostración está publicada en [GitHub Pages](https://glucas25.github.io/cronograma-jlm-sheets/).

## Datos de Google Sheets

Las direcciones de las hojas están vacías intencionalmente en `sheetUrls`, en `script.js`. En ese estado se usan los datos de demostración y no se realizan solicitudes a Google Sheets. Para conectar una hoja, agrega su URL de CSV publicada a la propiedad correspondiente (`academico`, `civico` o `vicerrectorado`). Al hacerlo, la aplicación cargará esa hoja en vez de los datos de ejemplo.

No agregues direcciones privadas, credenciales ni datos sensibles al código: el repositorio y el sitio de GitHub Pages son públicos.

## Ejecución local

Desde la carpeta del proyecto, inicia un servidor estático:

```bash
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>. No se requiere proceso de compilación.
