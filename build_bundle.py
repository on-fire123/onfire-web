import hashlib
import re
import os

order = [
    'js/data.js',
    'js/api.js',
    'js/authValidation.js',
    'js/store.js',
    'js/cart.js',
    'js/components/toast.js',
    'js/components/whatsapp.js',
    'js/components/modals.js',
    'js/components/header.js',
    'js/components/footer.js',
    'js/views/adminLayout.js',
    'js/views/homeView.js',
    'js/views/productsView.js',
    'js/views/productDetailView.js',
    'js/views/solutionsView.js',
    'js/views/quoteView.js',
    'js/views/servicesView.js',
    'js/views/trainingsView.js',
    'js/views/aboutView.js',
    'js/views/contactView.js',
    'js/views/cartView.js',
    'js/views/checkoutView.js',
    'js/views/confirmationView.js',
    'js/views/loginView.js',
    'js/views/registerView.js',
    'js/views/customerPortalView.js',
    'js/views/adminDashboardView.js',
    'js/views/adminWebConfigView.js',
    'js/views/adminProductsView.js',
    'js/views/adminQuotesView.js',
    'js/views/adminOrdersView.js',
    'js/views/adminCustomersView.js',
    'js/views/adminInventoryView.js',
    'js/views/adminTrainingsView.js',
    'js/views/adminIntegrationsView.js',
    'js/views/adminSettingsView.js',
    'js/views/adminMiscViews.js',
    'js/router.js',
    'js/app.js'
]

combined = ['(function() {\n  "use strict";\n']

for filepath in order:
    if not os.path.exists(filepath):
        print(f"ERROR: File not found: {filepath}")
        continue
    with open(filepath, 'r', encoding='utf-8') as f:
        code = f.read()
    
    # Strip multiline and single line imports
    code = re.sub(r'import\s+[\s\S]*?from\s+[\'"][^\'"]+[\'"];?', '', code)
    # Strip export declarations like `export const foo = ...` or `export class Bar ...`
    code = re.sub(r'\bexport\s+(const|class|function|let|var)\b', r'\1', code)
    # Strip standalone export blocks like `export { foo, bar };`
    code = re.sub(r'\bexport\s*\{[^}]*\};?', '', code)
    # Strip export default
    code = re.sub(r'\bexport\s+default\s+', '', code)
    
    combined.append(f'\n// ==================== {filepath} ====================\n')
    combined.append(code)

def compact_js(src):
    out = []
    n = len(src)
    i = 0
    prev_sig = ''
    in_template_expr = []

    def prev_char_is_regex_prefix(ch):
        return ch in ('', '(', '=', ':', ',', '[', '!', '&', '|', '?', ';', '{', '}', '\n', '+', '-', '*', '%', '<', '>', '^', '~')

    while i < n:
        c = src[i]
        nxt = src[i + 1] if i + 1 < n else ''

        # String literal '...' or "..."
        if c in ("'", '"'):
            q = c
            out.append(c)
            i += 1
            while i < n:
                ch = src[i]
                out.append(ch)
                if ch == '\\' and i + 1 < n:
                    out.append(src[i + 1])
                    i += 2
                    continue
                i += 1
                if ch == q:
                    break
            prev_sig = q
            continue

        # Template literal `...` (recursive brace/string-aware parser so ${ {a:1} } or nested `...` never break)
        if c == '`':
            def consume_template(pos):
                out.append('`')
                pos += 1
                while pos < n:
                    ch = src[pos]
                    if ch == '\\' and pos + 1 < n:
                        out.append(ch)
                        out.append(src[pos + 1])
                        pos += 2
                        continue
                    if ch == '$' and pos + 1 < n and src[pos + 1] == '{':
                        out.append('${')
                        pos += 2
                        brace = 1
                        while pos < n and brace > 0:
                            ec = src[pos]
                            if ec in ("'", '"'):
                                eq = ec
                                out.append(ec)
                                pos += 1
                                while pos < n:
                                    ech = src[pos]
                                    out.append(ech)
                                    if ech == '\\' and pos + 1 < n:
                                        out.append(src[pos + 1])
                                        pos += 2
                                        continue
                                    pos += 1
                                    if ech == eq:
                                        break
                                continue
                            if ec == '`':
                                pos = consume_template(pos)
                                continue
                            if ec == '{':
                                brace += 1
                            elif ec == '}':
                                brace -= 1
                            out.append(ec)
                            pos += 1
                        continue
                    if ch == '`':
                        out.append('`')
                        pos += 1
                        break
                    out.append(ch)
                    pos += 1
                return pos

            i = consume_template(i)
            prev_sig = '`'
            continue

        # Line comment //
        if c == '/' and nxt == '/':
            i += 2
            while i < n and src[i] != '\n':
                i += 1
            continue

        # Block comment /* ... */
        if c == '/' and nxt == '*':
            i += 2
            while i + 1 < n and not (src[i] == '*' and src[i + 1] == '/'):
                i += 1
            i += 2
            continue

        # Regex literal /.../flags
        if c == '/' and prev_char_is_regex_prefix(prev_sig):
            out.append(c)
            i += 1
            in_class = False
            while i < n:
                ch = src[i]
                out.append(ch)
                if ch == '\\' and i + 1 < n:
                    out.append(src[i + 1])
                    i += 2
                    continue
                if ch == '[':
                    in_class = True
                elif ch == ']' and in_class:
                    in_class = False
                elif ch == '/' and not in_class:
                    i += 1
                    break
                elif ch == '\n':
                    i += 1
                    break
                i += 1
            while i < n and src[i].isalpha():
                out.append(src[i])
                i += 1
            prev_sig = '/'
            continue

        if not c.isspace():
            prev_sig = c
        elif c == '\n':
            prev_sig = '\n'
        out.append(c)
        i += 1

    # Collapse redundant blank lines & trailing spaces safely outside template literals
    lines = ''.join(out).splitlines()
    cleaned = [line.rstrip() for line in lines if line.strip() != '']
    return '\n'.join(cleaned)


combined.append('\n})();\n')

bundle_code = compact_js('\n'.join(combined)) + '\n'

with open('js/bundle.js', 'w', encoding='utf-8') as f:
    f.write(bundle_code)

bundle_hash = hashlib.sha256(bundle_code.encode('utf-8')).hexdigest()[:10]
if os.path.exists('index.html'):
    with open('index.html', 'r', encoding='utf-8') as f:
        html = f.read()
    updated_html = re.sub(
        r'src="js/bundle\.js(?:\?v=[a-f0-9]+)?"',
        f'src="js/bundle.js?v={bundle_hash}"',
        html
    )
    if updated_html != html:
        with open('index.html', 'w', encoding='utf-8') as f:
            f.write(updated_html)

print('Bundle created successfully! Files bundled:', len(order), 'Size:', len(bundle_code), 'bytes', 'Hash:', bundle_hash)
