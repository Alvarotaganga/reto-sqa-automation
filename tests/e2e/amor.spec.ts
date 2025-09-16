import { test } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

test.describe('Test simple: entrar a categoría Amor y click producto MDF 0001', () => {
  let homePage: HomePage;
  let productoPage: ProductoPage;
  let carritoPage : CarritoPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productoPage = new ProductoPage(page);
    carritoPage = new CarritoPage(page);

    await homePage.goto();
  });

  test('Seleccionar categoría Amor y click producto con título MDF 0001', async ({ page }) => {
    // Seleccionar categoría Amor
    await homePage.seleccionarCategoria('Amor');

    await productoPage.validarProductoVisible('MDF 0001','MDF 00010');

    await productoPage.agregarProductoAlCarrito('MDF 0001');

    await productoPage.clickSeguirComprando();
    await productoPage.validarProductoVisible('MDF 00010');
    await productoPage.agregarProductoAlCarrito('MDF 00010');
    await productoPage.validarProductoVisible('MDF 0001','MDF 00010');

   
  
    await productoPage.esperarHastaVisible(productoPage.mensajeExito);

    await carritoPage.abrirCarrito();

    await carritoPage.validarContenidoCarritoEsperado([
  { nombre: 'MDF 0001', precio: 129000 },
  { nombre: 'MDF 00010', precio: 260000 }
]);

  });
});
