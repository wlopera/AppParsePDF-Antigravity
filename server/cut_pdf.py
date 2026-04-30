import fitz  # PyMuPDF
import os
import sys

# Forzar salida en UTF-8
if sys.stdout.encoding != 'UTF-8':
    sys.stdout.reconfigure(encoding='utf-8')

def process_pdf(input_path, output_dir):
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

    try:
        # =========================
        # 🔹 HEADER
        # =========================
        print("Recortando Header...")
        doc = fitz.open(input_path)
        for page in doc:
            # Rect(x0, y0, x1, y1)
            new_rect = fitz.Rect(660, 0, 792, 612)
            page.set_mediabox(new_rect)
        doc.save(output_header)
        doc.close()
        print(f"✅ Header OK: {output_header}")

        # =========================
        # 🔹 TABLA
        # =========================
        print("Recortando Tabla...")
        doc = fitz.open(input_path)
        for page in doc:
            rect = page.rect
            new_rect = fitz.Rect(rect.x0, rect.y0, 680, 612)
            page.set_mediabox(new_rect)
        doc.save(output_tabla)
        doc.close()
        print(f"✅ Tabla OK: {output_tabla}")

        return True
    except Exception as e:
        print(f"❌ Error en PyMuPDF: {str(e)}")
        return False

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python cut_pdf.py <input_path> [output_dir]")
        sys.exit(1)

    input_file = sys.argv[1]
    output_folder = sys.argv[2] if len(sys.argv) > 2 else "outputCutoutPDF"

    input_file = os.path.abspath(input_file)
    output_folder = os.path.abspath(output_folder)

    success = process_pdf(input_file, output_folder)
    
    if success:
        print("--- PROCESO FINALIZADO CON ÉXITO ---")
        sys.exit(0)
    else:
        sys.exit(1)
