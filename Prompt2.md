# 🧠 Prompt para Antigravity – App PDF Processor v2 (Separar + Recortar)

## 🎯 OBJETIVO

Extender la aplicación existente de procesamiento de PDF agregando:

- Menú lateral izquierdo (sidebar)
- Dos módulos funcionales:
  1. Separar PDF (existente)
  2. Recortar PDF (nuevo)

La app debe permitir cambiar entre módulos sin romper la arquitectura actual.

---

# 🧭 UI GENERAL (NUEVO)

## 📌 Sidebar izquierdo

Crear un menú fijo en el lado izquierdo con:

📂 Separar PDF  
✂️ Recortar PDF  

### Comportamiento:

- Click en cada opción cambia la vista principal
- Mantener estado independiente por módulo
- UI moderna tipo dashboard

---

# 📄 MÓDULO 1: SEPARAR PDF (EXISTENTE)

## 🎯 Mantener funcionalidad actual SIN cambios

Debe incluir:

- Drag & Drop PDF
- Vista previa del PDF
- Botón:

Dividir PDF en páginas

- Backend Node + Python existente
- Output:

outputPDF/
  pagina_001.pdf
  pagina_002.pdf

---

## ⚙️ Python (se mantiene igual)

Usar el script existente basado en pypdf.

---

## 🧠 UX

- Loading spinner
- Success state
- Lista de archivos generados
- Opcional: descarga individual

---

# ✂️ MÓDULO 2: RECORTAR PDF (NUEVO)

## 🎯 OBJETIVO

Permitir:

1. Subir PDF
2. Previsualizarlo
3. Seleccionar visualmente área del PDF
4. Dividir en:

- header.pdf
- tabla.pdf

---

## 📌 INPUT

- Drag & Drop PDF
- Solo .pdf
- Mostrar preview automático

---

## 📌 INTERACCIÓN NUEVA (IMPORTANTE)

### 🔍 Selección visual de recorte

- Mostrar PDF en pantalla grande
- Permitir click o selección de área (overlay o coordenadas)
- Mostrar zona seleccionada en preview

---

## 📌 BOTÓN DE ACCIÓN

Recortar PDF

Solo aparece si hay PDF cargado.

---

## ⚙️ BACKEND (Node.js)

Endpoint nuevo:

POST /api/recortar-pdf

### Flujo:

1. Recibir PDF
2. Guardar en:

inputCutoutPDF/paginaXYZ.pdf

3. Ejecutar script Python
4. Retornar:

{
  "success": true,
  "files": ["header.pdf", "tabla.pdf"]
}

---

## 🐍 PYTHON SCRIPT (NUEVO)

```python
import fitz  # PyMuPDF
import os

input_path = "inputCutoutPDF/paginaXYZ.pdf"

output_header = "outputCutoutPDF/header.pdf"
output_tabla = "outputCutoutPDF/tabla.pdf"

os.makedirs("outputCutoutPDF", exist_ok=True)

# =========================
# 🔹 HEADER
# =========================
doc_header = fitz.open(input_path)

for page in doc_header:
    new_rect = fitz.Rect(
        660,
        0,
        792,
        612
    )
    print("Area Header:", new_rect)
    page.set_mediabox(new_rect)

doc_header.save(output_header)

# =========================
# 🔹 TABLA
# =========================
doc_tabla = fitz.open(input_path)

for page in doc_tabla:
    rect = page.rect

    new_rect = fitz.Rect(
        rect.x0,
        rect.y0,
        680,
        612
    )
    print("Area Tabla:", new_rect)

    page.set_mediabox(new_rect)

doc_tabla.save(output_tabla)

print("✅ Header:", output_header)
print("✅ Tabla:", output_tabla)

📦 CARPETAS NUEVAS

inputCutoutPDF/
outputCutoutPDF/

🧠 REGLA IMPORTANTE:

Cada vez que se suba un nuevo PDF:

Eliminar contenido anterior de inputCutoutPDF
Eliminar contenido anterior de outputCutoutPDF
Procesar solo el nuevo archivo
🖼️ UI DEL MÓDULO RECORTAR PDF
Vista principal:
Preview PDF grande
Overlay de selección de área
Botón “Recortar PDF”
📄 RESULTADO FINAL

Mostrar:

📁 header.pdf
📁 tabla.pdf

Cada uno con:

Preview
Botón de descarga
🎨 UX / DISEÑO
Sidebar fijo
Layout tipo dashboard
Cards modernas
Drag & drop visual
Animaciones suaves
Feedback visual (loading/success/error)
🧠 ARQUITECTURA

/src
/components
Sidebar.tsx
PdfUploader.tsx
PdfViewer.tsx
SeparatorModule.tsx
CutoutModule.tsx

/server
index.ts
routes/
splitPdf.ts
cutPdf.ts

/inputPDF
/outputPDF

/inputCutoutPDF
/outputCutoutPDF

🚀 RESULTADO FINAL

La aplicación debe permitir:

📂 Separar PDF
Subir PDF
Verlo
Dividirlo en páginas
✂️ Recortar PDF
Subir PDF
Visualizarlo
Seleccionar áreas
Generar:
header.pdf
tabla.pdf