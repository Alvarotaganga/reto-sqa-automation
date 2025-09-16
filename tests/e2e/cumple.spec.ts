import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { CategoriaPage } from '../../pages/categoria.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

test.describe('Flujos de compra - Cumpleaños y producto MDF 0001', () => {
  /**
   * Usamos reintentos (retries) para mejorar estabilidad, porque:
   * - La carga y visibilidad de elementos dinámicos puede variar
   * - Animaciones o retrasos pueden hacer fallar clicks o expect visibles
   */
  test.describe.configure({ retries: 2 });

  let homePage: HomePage;
  let categoriaPage: CategoriaPage;
  let productoPage: ProductoPage;
  let carritoPage: CarritoPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    categoriaPage = new CategoriaPage(page);
    productoPage = new ProductoPage(page);
    carritoPage = new CarritoPage(page);
    await homePage.goto();
  });

  test('Agregar producto MDF 0001 al carrito, eliminar y validar carrito vacío', async ({ page }, testInfo) => {
    // 1. Seleccionar categoría "Cumpleaños" usando método de HomePage
    await homePage.seleccionarCategoria('Cumpleaños');

    // 3. Hover seguro en la imagen del producto MDF 0001
    await productoPage.validarProductoVisible('MDF 0001');

    // 4. Click en "Añadir al carrito" para MDF 0001
    await productoPage.agregarProductoAlCarrito('MDF 0001');

    // 7. Captura pantalla del carrito con producto antes de eliminar
    await carritoPage.abrirCarrito();

    await testInfo.attach('Carrito con producto antes de eliminar', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });

    // 8. Click en eliminar producto
    await carritoPage.eliminarProducto('MDF 0001');

    // 9. Validar carrito vacío (mensaje y sin productos)
    await carritoPage.validarCarritoVacio();

    // 10. Captura pantalla del carrito vacío después de eliminar
    await testInfo.attach('Carrito vacío después de eliminar', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });
});
