"""Rigenera sorgenti/ da app.html (codice senza i blocchi di dati) e aggiorna il grafo Graphify.
Uso:  python3 aggiorna_grafo.py   (dalla cartella del repository)"""
import re, subprocess, os
s = open('app.html', encoding='utf8').read()
os.makedirs('sorgenti', exist_ok=True)
open('sorgenti/app.css', 'w').write(re.search(r'<style>(.*?)</style>', s, re.S).group(1))
i = s.rfind('<script>'); j = s.find('</script>', i); js = s[i + 8:j]
out = []
for l in js.split('\n'):
    if len(l) > 3000 and l.startswith('const '):
        out.append(l.split('=')[0] + '="<<immagine/dati base64, %d caratteri>>";' % len(l))
    else:
        out.append(l)
open('sorgenti/app.js', 'w').write('\n'.join(out))
body = re.search(r'<body[^>]*>(.*)</body>', s, re.S).group(1)
open('sorgenti/markup.html', 'w').write(re.sub(r'<script.*?</script>', '', body, flags=re.S))
subprocess.run(['graphify', 'update', '.'], check=True)
