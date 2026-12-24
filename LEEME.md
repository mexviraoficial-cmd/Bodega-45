# Bodega 45 · gimnasio de ejemplo

Página de muestra de MEXVIRA (gimnasio de pesas y box en Mérida). El negocio, los precios y las personas son ficticios. Sin librerías.

## Carpetas
- `index.html`: la página (textos y secciones).
- `css/estilos.css`: colores, letras y diseño. Las letras están en `css/fonts/`.
- `js/datos.js`: **lo que cambia el negocio**.
- `js/app.js`: el funcionamiento. Normalmente no hay que tocarlo.
- `img/`: fotos.
- `favicon.svg`: ícono de la pestaña.

## Cómo cambiar los datos
Todo está en `js/datos.js`:
- **WhatsApp y dirección:** busca `const DATOS`. El WhatsApp va con 52 y los 10 dígitos, sin espacios. La dirección con la forma "Calle X #N entre X y X" dibuja sola el croquis.
- **Horario:** busca `const HORARIO` (domingo a sábado, en formato de 24 horas).
- **Precios:** busca `const PLANES` (días por semana y precio al mes).
- **Clases y entrenadores:** busca `const CLASES`.
- **Horario de clases:** busca `const SEMANA` (lunes a sábado).

## Fotos
Para cambiar una foto, guarda la nueva en `img/` con el mismo nombre y en formato `.webp`.
Las fotos de muestra se hicieron con IA. Cámbialas por fotos reales del negocio.

## Letras
Archivo (licencia SIL OFL), guardadas en `css/fonts/`.
