from PyPDF2 import PdfReader, PdfWriter

reader = PdfReader("main.pdf")
writer = PdfWriter()
for p in reader.pages:
    writer.add_page(p)

writer.add_metadata({
    "/Title": "Secret Document",
    "/Author": "Dracula",
    "/Subject": "CTF Challenge",
    "/Keywords": "pdf,metadata,flag",
    "/Creator": "PyPDF2",
    "/Producer": "PyPDF2",
    "/Flag": "eycc{a9x0Drcaula8f7k}"
})

with open("secret_js.pdf", "wb") as f:
    writer.write(f)
