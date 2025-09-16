import { Page, expect,Locator } from '@playwright/test';

export class ProductoPage {
  readonly page: Page;
  readonly botonSeguirComprando: Locator;
  readonly mensajeExito : Locator;

  constructor(page: Page) {
    this.page = page;
    this.botonSeguirComprando = this.page.locator("//a[contains(@class, 'wc-forward') and text()='Seguir comprando']");
    this.mensajeExito = this.page.locator("//div[@class='woocommerce-message' and contains(., 'se ha añadido a tu carrito')]");
  }


  async validarProductoVisible(...titulos: string[]) {
    for (const titulo of titulos) {
    const productoContenedor = this.page.locator(`//div[contains(@class, 'block-inner')][.//a[@title='${titulo}']]`);
    await expect(productoContenedor).toBeVisible({ timeout: 10000 });
  }
  }

  
   async esperarHastaVisible(locator: Locator, timeout: number = 10000) {
  await expect(locator).toBeVisible({ timeout });
}

  async agregarProductoAlCarrito(productTitle: string) {
    const contenedor = this.page.locator(`//div[contains(@class, 'block-inner')][.//a[@title='${productTitle}']]`);
    await expect(contenedor).toBeVisible({ timeout: 10000 });

    const imagen = contenedor.locator(`xpath=.//img[contains(@class, 'unveil-image')]`);
    await imagen.scrollIntoViewIfNeeded();
    await imagen.hover();

    const botonAgregar = contenedor.locator(`xpath=.//a[contains(@class, 'add_to_cart_button')]`);
    await expect(botonAgregar).toBeVisible({ timeout: 10000 });
    await botonAgregar.scrollIntoViewIfNeeded();
    await botonAgregar.click();

   
  }

  async agregarProductoPorId(productId: string) {
    const contenedor = this.page.locator(`//div[contains(@class, 'post-${productId}')]`);
    await expect(contenedor).toBeVisible({ timeout: 10000 });

    await contenedor.scrollIntoViewIfNeeded();
    await contenedor.hover();

    const botonAgregar = this.page.locator(`//a[@data-product_id='${productId}' and contains(@class, 'add_to_cart_button')]`);
    await expect(botonAgregar).toBeVisible({ timeout: 10000 });
    await botonAgregar.scrollIntoViewIfNeeded();
    await botonAgregar.click();
  }

 
  async clickBoton(boton: Locator) {
    await expect(boton).toBeVisible({ timeout: 10000 });
    await boton.scrollIntoViewIfNeeded();
    await boton.click();
  }

 async clickSeguirComprando() {
    await this.clickBoton(this.botonSeguirComprando);
  }
}
