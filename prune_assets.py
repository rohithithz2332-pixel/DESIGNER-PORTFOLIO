import pathlib, shutil, urllib.parse, sys

DRY = '--apply' not in sys.argv
root = pathlib.Path('.').resolve()
dest = root.parent / 'portfolio-sources'   # unused files are moved here

text = ''
for p in list(root.glob('*.html')) + [root / 'script.js', root / 'style.css']:
    text += p.read_text(encoding='utf-8', errors='ignore')
text = urllib.parse.unquote(text)

KEEP_DIRS = ('assets/images/portfolio workssssss/carousals/', 'assets/fonts/')
count = total = 0
for f in sorted((root / 'assets').rglob('*')):
    if not f.is_file():
        continue
    rel = f.relative_to(root).as_posix()
    if rel in text or rel.startswith(KEEP_DIRS):
        continue
    count += 1
    total += f.stat().st_size
    print(('WOULD MOVE ' if DRY else 'MOVED ') + rel)
    if not DRY:
        t = dest / rel
        t.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(f), str(t))

print(f'{count} files, {total // 1048576} MB', '(dry run)' if DRY else '')