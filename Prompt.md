# 🧠 Prompt para Antigravity – Visor y Procesador de PDF

## 🎯 OBJETIVO

Generar un formulario en una APP web con las siguientes características:

1. Subir o arrastrar un archivo PDF
2. Visualizar el PDF en pantalla
3. Ejecutar un proceso backend en Python para dividir el PDF en páginas individuales
4. Mostrar el resultado procesado

---

## 🧩 FRONTEND (React + TypeScript + Vite)

### 📌 1. Componente de carga de PDF

* Crear un componente tipo "Dropzone"
* Debe permitir:

  * Arrastrar y soltar archivo
  * Seleccionar archivo desde el explorador
* Solo aceptar archivos `.pdf`

**Comportamiento esperado:**

* Mostrar mensaje:
  "Arrastra tu PDF aquí o haz clic para seleccionar"
* Validar tipo de archivo antes de aceptar

---

### 📌 2. Vista previa del PDF

* Una vez cargado el archivo:

  * Mostrar el PDF en pantalla debajo del uploader
* Usar:

  * `<iframe>` o librería como `react-pdf`

**Estilos:**

* Ancho: 100%
* Alto: ~500px
* Bordes suaves o card layout

---

### 📌 3. Botón de acción

* Mostrar un botón SOLO cuando haya un PDF cargado:

```
Dividir PDF en páginas
```

* Al hacer clic:

  * Enviar el archivo al backend

---

### 📌 4. Estado y UX

Manejar estados:

* `loading` → mientras procesa
* `success` → cuando termina
* `error` → si falla

Mostrar:

* Spinner durante procesamiento
* Mensaje de éxito
* Lista de archivos generados (opcional)

---

## ⚙️ BACKEND (Node.js + integración con Python)

### 📌 Endpoint requerido

```
POST /api/dividir-pdf
```

---

### 📌 Lógica del backend

1. Recibir archivo PDF
2. Guardarlo en:

```
inputPDF/Pedidos.pdf
```

3. Ejecutar script Python usando `child_process`
4. Esperar a que termine
5. Retornar respuesta JSON

---

## 🐍 SCRIPT PYTHON (USAR ESTE EXACTAMENTE)

```python
from pypdf import PdfReader, PdfWriter
import os

archivo_entrada = "inputPDF/Pedidos.pdf"
carpeta_destino = "outputPDF"

if not os.path.exists(carpeta_destino):
    os.makedirs(carpeta_destino)

try:
    reader = PdfReader(archivo_entrada)
    total_paginas = len(reader.pages)

    for i in range(total_paginas):
        writer = PdfWriter()
        writer.add_page(reader.pages[i])

        nombre_salida = f"{carpeta_destino}/pagina_{i+1:03d}.pdf"
        
        with open(nombre_salida, "wb") as salida:
            writer.write(salida)

except Exception as e:
    print(f"Error: {e}")
```

---

### 📌 Respuesta esperada del backend

```json
{
  "success": true,
  "files": ["pagina_001.pdf", "pagina_002.pdf"]
}
```

---

## 🎨 UI / UX

* Diseño moderno
* Cards con sombras suaves
* Botones con hover
* Buen espaciado
* Responsive

---

## 📦 ESTRUCTURA SUGERIDA

```
/src
  /components
    PdfUploader.tsx
    PdfViewer.tsx
    ActionPanel.tsx

/server
  index.ts

/inputPDF
/outputPDF
```

---

## 🚀 BONUS (opcional)

* Mostrar lista de PDFs generados
* Permitir descarga individual
* Mostrar thumbnails de cada página

---

## 🧠 RESTRICCIONES

* NO reescribir la app completa
* Integrar sobre la existente
* Mantener TypeScript
* Código modular y limpio

---

## 🎯 RESULTADO FINAL

Una app donde:

1. Subes un PDF
2. Lo ves en pantalla
3. Presionas "Dividir PDF"
4. Se ejecuta Python
5. Obtienes los archivos separados

## 🎯 Carpetas

input: carpeta donde se debe almacenar los PDF para su procesamiento
output: carpeta donde se deben guardar los PDF separados.

### Nomnclaturas

El nombre del archivo de salida debe ser "Pagina" + numero de pagina en formato de 3 digitos.

### 
---
