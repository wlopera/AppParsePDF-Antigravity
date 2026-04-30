import sys
import os
from pypdf import PdfReader, PdfWriter

# Adaptado para manejar nombres dinámicos manteniendo la lógica original
if len(sys.argv) < 2:
    print("Error: No se proporcionó el archivo de entrada")
    sys.exit(1)

archivo_entrada = sys.argv[1]
# Si se pasa un segundo argumento, se usa como carpeta de destino, sino se usa el valor por defecto
carpeta_destino = sys.argv[2] if len(sys.argv) > 2 else "outputPDF"

if not os.path.exists(carpeta_destino):
    os.makedirs(carpeta_destino)

try:
    # Mantener nombre original para el prefijo de salida
    nombre_base = os.path.splitext(os.path.basename(archivo_entrada))[0]
    
    reader = PdfReader(archivo_entrada)
    total_paginas = len(reader.pages)

    for i in range(total_paginas):
        writer = PdfWriter()
        writer.add_page(reader.pages[i])

        # Formato: [NombreOriginal]_pagina_[001].pdf
        nombre_salida = f"{carpeta_destino}/{nombre_base}_pagina_{i+1:03d}.pdf"
        
        with open(nombre_salida, "wb") as salida:
            writer.write(salida)

    print(f"Procesadas {total_paginas} páginas.")

except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
