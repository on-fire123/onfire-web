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

combined.append('\n})();\n')

bundle_code = '\n'.join(combined)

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
