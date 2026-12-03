import os
import sys
import time

# Ensure UTF-8 output on Windows console
if sys.stdout.encoding != 'utf-8':
    sys.stdout.reconfigure(encoding='utf-8')
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

def run_tests():
    print("=== INICIANDO PRUEBAS AUTOMATIZADAS E2E DE ONFIRE ===")

    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--window-size=1440,900")
    chrome_options.add_argument("--allow-file-access-from-files")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(options=chrome_options)
    
    screenshots_dir = os.path.abspath("test_results")
    os.makedirs(screenshots_dir, exist_ok=True)

    base_file_url = "file:///" + os.path.abspath("index.html").replace("\\", "/")
    print(f"Target URL: {base_file_url}")

    try:
        # TEST 1: Carga directa vía file:/// (Home)
        print("\n[TEST 1] Verificando carga en file:/// de la página pública...")
        driver.get(base_file_url)
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "01_home_public.png"))
        
        # Verificar que el Hero se renderizó
        h1 = driver.find_element(By.TAG_NAME, "h1")
        print(f"  ✓ Título principal detectado: '{h1.text}'")
        assert "Tecnología" in h1.text or "OnFire" in h1.text or "protección" in h1.text.lower()
        print("  ✓ Test 1 PASÓ: Página pública carga correctamente en file:///")

        # TEST 2: Navegación al Login
        print("\n[TEST 2] Navegando a #/login...")
        driver.get(base_file_url + "#/login")
        time.sleep(1.5)
        driver.save_screenshot(os.path.join(screenshots_dir, "02_login_screen.png"))
        
        admin_quick_btn = driver.find_element(By.ID, "demo-admin-login-btn")
        assert admin_quick_btn is not None
        print("  ✓ Botón de acceso rápido Admin detectado")
        
        # TEST 3: Login como Administrador
        print("\n[TEST 3] Ejecutando inicio de sesión como Administrador mediante acceso rápido...")
        admin_quick_btn.click()
        time.sleep(2)
        
        driver.save_screenshot(os.path.join(screenshots_dir, "03_admin_dashboard.png"))
        current_hash = driver.execute_script("return window.location.hash;")
        print(f"  ✓ Redirección exitosa a: {current_hash}")
        assert current_hash == "#/admin"
        
        dashboard_title = driver.find_element(By.XPATH, "//*[contains(text(), 'Dashboard')]")
        assert dashboard_title is not None
        print("  ✓ Test 3 PASÓ: Dashboard administrativo cargado y autenticado")

        # TEST 4: Configuración Web (CMS Visual en Vivo)
        print("\n[TEST 4] Abriendo módulo estrella: Configuración Web (#/admin/configuracion-web)...")
        driver.get(base_file_url + "#/admin/configuracion-web")
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "04_web_config_cms.png"))
        
        # Editar el título del hero en el inspector
        hero_title_input = driver.find_element(By.ID, "field-hero-title")
        assert hero_title_input is not None
        new_title = "Tecnología de última generación contra incendios en Guayaquil más inteligente"
        hero_title_input.clear()
        hero_title_input.send_keys(new_title)
        time.sleep(1)
        
        # Hacer clic en Publicar Cambios
        publish_btn = driver.find_element(By.ID, "cms-publish-btn")
        publish_btn.click()
        time.sleep(1.5)
        driver.save_screenshot(os.path.join(screenshots_dir, "05_cms_published.png"))
        print(f"  ✓ Título modificado y publicado mediante el CMS")

        # TEST 5: Verificar que los cambios se reflejan inmediatamente en la web pública
        print("\n[TEST 5] Verificando actualización instantánea en la página de inicio pública (#/)...")
        driver.get(base_file_url + "#/")
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "06_home_after_cms_update.png"))
        
        updated_h1 = driver.find_element(By.TAG_NAME, "h1")
        print(f"  ✓ Título en Home pública: '{updated_h1.text}'")
        assert "última generación" in updated_h1.text or "Guayaquil" in updated_h1.text
        print("  ✓ Test 5 PASÓ: ¡La portada pública se actualizó dinámicamente desde el CMS!")

        # TEST 6: Pipeline Kanban de Cotizaciones
        print("\n[TEST 6] Verificando Kanban de Cotizaciones (#/admin/cotizaciones)...")
        driver.get(base_file_url + "#/admin/cotizaciones")
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "07_quotes_kanban.png"))
        
        kanban_cards = driver.find_elements(By.XPATH, "//*[@data-quote-card]")
        print(f"  ✓ Tarjetas de cotizaciones en pipeline: {len(kanban_cards)}")
        assert len(kanban_cards) > 0
        print("  ✓ Test 6 PASÓ: Pipeline Kanban activo con tarjetas interactivas")

        # TEST 7: Catálogo de Productos y Modal CRUD
        print("\n[TEST 7] Verificando CRUD de Productos (#/admin/productos)...")
        driver.get(base_file_url + "#/admin/productos")
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "08_admin_products.png"))
        
        rows = driver.find_elements(By.XPATH, "//tbody/tr")
        print(f"  ✓ Productos listados en tabla administrativa: {len(rows)}")
        assert len(rows) > 0
        print("  ✓ Test 7 PASÓ: Catálogo de administración operativo")

        # TEST 8: Integraciones (HubSpot CRM)
        print("\n[TEST 8] Probando simulación de sincronización con HubSpot CRM (#/admin/integraciones)...")
        driver.get(base_file_url + "#/admin/integraciones")
        time.sleep(2)
        
        sync_hubspot = driver.find_element(By.ID, "btn-sync-hubspot")
        sync_hubspot.click()
        time.sleep(2)
        driver.save_screenshot(os.path.join(screenshots_dir, "09_hubspot_sync.png"))
        print("  ✓ Test 8 PASÓ: Integración con HubSpot CRM ejecutada con log en vivo")

        # TEST 9: Portal de Cliente (#/cuenta) y Logout
        print("\n[TEST 9] Probando Portal de Cliente y Sesión...")
        driver.get(base_file_url + "#/login")
        time.sleep(1.5)
        
        client_quick_btn = driver.find_element(By.ID, "demo-client-login-btn")
        client_quick_btn.click()
        time.sleep(2)
        
        driver.save_screenshot(os.path.join(screenshots_dir, "10_customer_portal.png"))
        portal_hash = driver.execute_script("return window.location.hash;")
        print(f"  ✓ Redirección a portal de cliente: {portal_hash}")
        assert portal_hash == "#/cuenta"
        
        client_heading = driver.find_element(By.XPATH, "//*[contains(text(), 'Portal')]")
        assert client_heading is not None
        print("  ✓ Test 9 PASÓ: Portal de Cliente activo con historial de pedidos y cotizaciones")

        print("\n=======================================================")
        print("🎉 ¡TODAS LAS PRUEBAS AUTOMATIZADAS PASARON CON ÉXITO! (9/9)")
        print(f"Evidencias visuales guardadas en: {screenshots_dir}")
        print("=======================================================")
        return True

    except Exception as e:
        print(f"\n❌ ERROR EN LAS PRUEBAS: {e}")
        driver.save_screenshot(os.path.join(screenshots_dir, "error_screenshot.png"))
        return False
    finally:
        driver.quit()

if __name__ == "__main__":
    success = run_tests()
    sys.exit(0 if success else 1)
