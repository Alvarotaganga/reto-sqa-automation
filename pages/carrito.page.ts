import { Page, expect } from "@playwright/test";
import { ProductoPage } from "./producto.page";

export class CarritoPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async abrirCarrito() {
    const iconoCarrito = this.page.locator(
      `//a[contains(@class, 'mini-cart') and contains(@class, 'dropdown-toggle')]`
    );
    await expect(iconoCarrito).toBeVisible({ timeout: 10000 });
    await iconoCarrito.click();

    const contenedorCarrito = this.page.locator(
      "//div[@class='widget_shopping_cart_content']"
    );
    const verCarrito = contenedorCarrito.getByText("Ver carrito", {
      exact: true,
    });

    try {
      await expect(verCarrito).toBeVisible({ timeout: 10000 });
      await verCarrito.click();
    } catch {
      console.warn('⚠️ "Ver carrito" no visible. Redirigiendo manualmente.');
      await this.page.goto("https://www.floristeriamundoflor.com/carrito/");
    }

    await expect(this.page.locator(`.woocommerce-cart-form`)).toBeVisible({
      timeout: 15000,
    });
  }

  async validarProductoEnCarrito(nombreProducto: string, href?: string) {
    let selector = `//tr[contains(@class, 'cart_item')]//td[contains(@class, 'product-name')]/a[text()='${nombreProducto}']`;
    if (href) {
      selector = `//tr[contains(@class, 'cart_item')]//td[contains(@class, 'product-name')]/a[@href='${href}' and text()='${nombreProducto}']`;
    }

    const producto = this.page.locator(selector);
    await expect(producto).toBeVisible({ timeout: 10000 });
  }

  async validarContenidoCarritoEsperado(
    productosEsperados: { nombre: string; precio: number }[]
  ) {
    const filas = this.page.locator("tr.cart_item");
    const cantidadItems = await filas.count();

    // 1. Validar cantidad de ítems
    expect(cantidadItems).toBe(productosEsperados.length);

    let subtotalCalculado = 0;

    for (let i = 0; i < cantidadItems; i++) {
      const fila = filas.nth(i);

      const nombre = await fila.locator(".product-name a").innerText();
      const precioTexto = await fila
        .locator(".product-price .amount")
        .first()
        .innerText();

      //2. Normalizar precio (elimina moneda, puntos de miles, etc.)
      const precioUnitario = parseFloat(
        precioTexto
          .replace(/[^\d,.-]/g, "")
          .replace(".", "")
          .replace(",", ".")
      );

      const esperado = productosEsperados.find((p) => p.nombre === nombre);
      expect(esperado).toBeTruthy();

      if (esperado) {
        expect(precioUnitario).toBeCloseTo(esperado.precio, 1);
        subtotalCalculado += precioUnitario;
      }
    }

    // 3. Validar subtotal
    const subtotalTexto = await this.page
      .locator(".cart-subtotal .amount")
      .innerText();
    const subtotal = parseFloat(
      subtotalTexto
        .replace(/[^\d,.-]/g, "")
        .replace(".", "")
        .replace(",", ".")
    );

    expect(subtotal).toBeCloseTo(subtotalCalculado, 1);

    console.log("validacion completa no hubo errores");
  }

  //4 eliminar producto
  async eliminarProducto(nombreProducto: string) {
    const producto = this.page.locator(
      `//tr[contains(@class, 'cart_item')]//td[contains(@class, 'product-name')]/a[text()='${nombreProducto}']/ancestor::tr`
    );
    const botonEliminar = producto.locator(`//a[contains(@class, 'remove')]`);
    await expect(botonEliminar).toBeVisible({ timeout: 10000 });
    await botonEliminar.click();
  }

  async validarCarritoVacio() {
    const mensajeCarritoVacio = this.page.locator(
      "//div[contains(@class, 'cart-empty') and contains(text(), 'Tu carrito está vacío')]"
    );
    await expect(mensajeCarritoVacio).toBeVisible({ timeout: 10000 });
  }
}
