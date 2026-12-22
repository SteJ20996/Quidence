"""Prepare handout PDFs for the site: python3 -I scripts/prepare-handouts.py <folder with the original PDFs>

Reads content/handouts/linear-algebra.json. For each handout it copies the original PDF, sets the title that search
engines and PDF readers show, and adds one line with a link to the handouts page at the top of the first page.
The pages, outline and links of the original stay as they are. Needs pypdf and reportlab.
"""
import io, json, os, sys
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import NameObject, TextStringObject
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def stamp(width, height, text):
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer, pagesize=(width, height), invariant=1)
    size, y = 9.5, height - 46
    c.setFont('Helvetica', size)
    c.setFillColorRGB(0.13, 0.36, 0.37)
    w = c.stringWidth(text, 'Helvetica', size)
    c.drawCentredString(width / 2, y, text)
    c.save()
    buffer.seek(0)
    return PdfReader(buffer).pages[0], ((width - w) / 2 - 4, y - 5, (width + w) / 2 + 4, y + size + 3)


def main(source):
    with open(os.path.join(ROOT, 'content', 'handouts', 'linear-algebra.json'), encoding='utf-8') as f:
        subject = json.load(f)
    out = os.path.join(ROOT, 'handouts', subject['folder'])
    for h in subject['handouts']:
        writer = PdfWriter(clone_from=os.path.join(source, h['original']))
        page = writer.pages[0]
        overlay, rect = stamp(float(page.mediabox.width), float(page.mediabox.height), subject['stamp'])
        page.merge_page(overlay)
        writer.add_annotation(0, Link(rect=rect, url=subject['url'], border=[0, 0, 0]))
        writer.add_metadata({'/Title': f"{h['title']} · {subject['subject']} Handout {h['number']}", '/Author': 'Quidence', '/Subject': subject['subject']})
        writer.root_object[NameObject('/Lang')] = TextStringObject('en-US')
        target = os.path.join(out, h['file'])
        with open(target, 'wb') as f:
            writer.write(f)
        assert len(PdfReader(target).pages) == h['pages'], h['file']
        print(h['file'], os.path.getsize(target))


if __name__ == '__main__':
    main(sys.argv[1])
