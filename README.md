# Cronogramas institucionales

Sitio estático para publicar cronogramas de una institución educativa. Se puede descargar o copiar este repositorio y configurar los datos de la propia institución sin modificar JavaScript.

## Vista de demostración

GitHub Pages: <https://glucas25.github.io/cronograma-jlm-sheets/>

Los datos ficticios se muestran **solo** para una pestaña cuya propiedad `url` esté vacía en `config.json`. Cuando se configura un URL, la aplicación carga esa hoja de Google Sheets y deja de usar el mock para esa pestaña. Las pestañas funcionan de forma independiente, así que se pueden conectar algunas hojas y dejar otras en demostración.

## Personalizar la institución

Edita `config.json`:

- `institution.name`: nombre que aparece como título de la página y encabezado.
- `institution.logo`: ruta a la imagen del logo. Reemplaza el archivo de `img/` por el logo de tu institución y actualiza la ruta (por ejemplo, `img/logo-institucion.png`). Usa una imagen incluida en este repositorio.
- `sheets`: configuración de las tres pestañas de datos.

No es necesario editar `index.html` para cambiar el nombre o logo: se aplican desde el JSON al abrir la página.

## Conectar Google Sheets

1. Crea una hoja de cálculo y agrega una pestaña (worksheet) para cada cronograma que quieras conectar. Los nombres sugeridos, que puedes cambiar en `sheetName`, son:
   - `academico`: `Cronograma Escolar`
   - `civico`: `Momentos Cívicos`
   - `vicerrectorado`: `Documentos`
2. En `config.json`, cambia `sheetName` al nombre exacto de la pestaña correspondiente de tu Google Sheet y pega su URL CSV publicada en `url`. Cada URL debe apuntar a la pestaña que se está configurando; si publicas o exportas hojas individualmente, usa el URL de CSV de cada una. Deja `url` como `""` para mantener los datos mock de esa pestaña.
3. La primera fila de cada worksheet debe contener encabezados. Configura en `columns` los nombres de encabezado exactos, respetando mayúsculas, espacios y tildes. Las columnas se muestran en el orden indicado.
4. Publica las hojas para que el URL CSV sea accesible sin iniciar sesión y prueba el sitio. No pongas aquí información confidencial.

Encabezados de ejemplo incluidos en `config.json` (puedes reemplazarlos por los de tus hojas):

| Clave en config | Nombre sugerido de la pestaña | Columnas de ejemplo |
| --- | --- | --- |
| `academico` | `Cronograma Escolar` | `Actividad`, `Fecha`, `Responsable`, `Observaciones` |
| `civico` | `Momentos Cívicos` | `Evento`, `Fecha`, `Curso`, `Responsable` |
| `vicerrectorado` | `Documentos` | `Documento`, `Periodo`, `Estado`, `Observaciones` |

Si una hoja conectada no contiene todas las columnas declaradas, la página mostrará un error con los encabezados que faltan. Los encabezados adicionales de la hoja no se muestran. Las direcciones de Google Sheets y cualquier dato visible en un sitio de GitHub Pages son públicos; no agregues credenciales ni enlaces privados al repositorio.

## Ejecución local

Desde la carpeta del proyecto, inicia un servidor estático:

```bash
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>. Se necesita un servidor local porque el navegador debe leer `config.json`; no abras `index.html` directamente como archivo. No se requiere proceso de compilación.
