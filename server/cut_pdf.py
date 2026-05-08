import fitz  # PyMuPDF
import os
import sys

# Forzar salida en UTF-8
if sys.stdout.encoding != 'UTF-8':
    sys.stdout.reconfigure(encoding='utf-8')

def process_pdf(input_path, output_dir, header_rect=None, table_rect=None):
    print(f"--- Iniciando proceso de recorte (Eliminación Física) ---")
    
    if not os.path.exists(input_path):
        print(f"Error: El archivo de entrada no existe: {input_path}")
        return False

    if not os.path.exists(output_dir):
        os.makedirs(output_dir, exist_ok=True)

    output_header = os.path.join(output_dir, "header.pdf")
    output_tabla = os.path.join(output_dir, "tabla.pdf")

    # Valores por defecto
    if not header_rect: header_rect = [660, 0, 792, 612]
    if not table_rect: table_rect = [0, 0, 680, 612]

    def crop_and_clean(input_file, output_file, crop_coords, label):
        print(f"Procesando {label}...")
        doc = fitz.open(input_file)
        rect_to_keep = fitz.Rect(*crop_coords)
        
        for page in doc:
            # 1. Definimos las áreas a borrar (todo lo que no es el rectángulo)
            # Creamos rectángulos para los 4 lados fuera del área de interés
            p_rect = page.rect
            
            # Áreas fuera del recorte para limpiar físicamente
            # Arriba, Abajo, Izquierda, Derecha
            out_top = fitz.Rect(p_rect.x0, p_rect.y0, p_rect.x1, rect_to_keep.y0)
            out_bottom = fitz.Rect(p_rect.x0, rect_to_keep.y1, p_rect.x1, p_rect.y1)
            out_left = fitz.Rect(p_rect.x0, rect_to_keep.y0, rect_to_keep.x0, rect_to_keep.y1)
            out_right = fitz.Rect(rect_to_keep.x1, rect_to_keep.y0, p_rect.x1, rect_to_keep.y1)

            for r in [out_top, out_bottom, out_left, out_right]:
                if not r.is_empty:
                    page.add_redact_annot(r, fill=(1, 1, 1)) # Relleno blanco
            
            # 2. Aplicamos la eliminación física del contenido
            page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
            
            # 3. Ajustamos el tamaño de la página al recorte para que se vea bien
            page.set_mediabox(rect_to_keep)
            page.set_cropbox(rect_to_keep)

        # Guardamos con limpieza de objetos
        doc.save(output_file, garbage=4, deflate=True, clean=True)
        doc.close()
        print(f"✅ {label} Finalizado y Limpio.")

    try:
        crop_and_clean(input_path, output_header, header_rect, "Header")
        crop_and_clean(input_path, output_tabla, table_rect, "Tabla")
        return True
    except Exception as e:
        print(f"❌ Error en Procesamiento Físico: {str(e)}")
        return False

if __name__ == "__main__":
    # Uso: python cut_pdf.py <input_path> <output_dir> <h_x0> <h_y0> <h_x1> <h_y1> <t_x0> <t_y0> <t_x1> <t_y1>
    if len(sys.argv) < 3:
        print("Uso: python cut_pdf.py <input_path> <output_dir> [h_x0 h_y0 h_x1 h_y1 t_x0 t_y0 t_x1 t_y1]")
        sys.exit(1)

    input_file = os.path.abspath(sys.argv[1])
    output_folder = os.path.abspath(sys.argv[2])
    
    header_coords = None
    table_coords = None

    if len(sys.argv) >= 11:
        try:
            header_coords = [float(x) for x in sys.argv[3:7]]
            table_coords = [float(x) for x in sys.argv[7:11]]
        except ValueError:
            print("Error: Las coordenadas deben ser números")
            sys.exit(1)

    success = process_pdf(input_file, output_folder, header_coords, table_coords)
    
    if success:
        print("--- PROCESO FINALIZADO CON ÉXITO ---")
        sys.exit(0)
    else:
        sys.exit(1)

