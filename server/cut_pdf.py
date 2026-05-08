import fitz  # PyMuPDF
import os
import sys

# Forzar salida en UTF-8
if sys.stdout.encoding != 'UTF-8':
    sys.stdout.reconfigure(encoding='utf-8')

def process_pdf(input_path, output_dir, header_rect=None, table_rect=None):
    print(f"--- Iniciando proceso de recorte ---")
    print(f"Input: {input_path}")
    print(f"Output Dir: {output_dir}")

    if not os.path.exists(input_path):
        print(f"Error: El archivo de entrada no existe: {input_path}")
        return False

    if not os.path.exists(output_dir):
        os.makedirs(output_dir, exist_ok=True)

    output_header = os.path.join(output_dir, "header.pdf")
    output_tabla = os.path.join(output_dir, "tabla.pdf")

    # Valores por defecto si no se proporcionan
    if not header_rect:
        header_rect = [660, 0, 792, 612]
    if not table_rect:
        table_rect = [0, 0, 680, 612]

    try:
        # =========================
        # 🔹 HEADER
        # =========================
        print(f"Recortando Header con: {header_rect}")
        doc = fitz.open(input_path)
        for page in doc:
            page.set_mediabox(fitz.Rect(*header_rect))
        doc.save(output_header)
        doc.close()
        print(f"✅ Header OK: {output_header}")

        # =========================
        # 🔹 TABLA
        # =========================
        print(f"Recortando Tabla con: {table_rect}")
        doc = fitz.open(input_path)
        for page in doc:
            page.set_mediabox(fitz.Rect(*table_rect))
        doc.save(output_tabla)
        doc.close()
        print(f"✅ Tabla OK: {output_tabla}")

        return True
    except Exception as e:
        print(f"❌ Error en PyMuPDF: {str(e)}")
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

