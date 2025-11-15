export class ProductsPage {
    constructor(page) {
        this.page = page;
        this.productName = page.locator('.inventory_item_name').first();
        this.addToCartBtn = page.locator('button.btn_inventory').first();
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async getFirstProductName() {
        await this.productName.waitFor();  // wait for it to appear
        return await this.productName.textContent();
    }

    async addFirstProductToCart() {
        await this.addToCartBtn.click();
    }

    async openCart() {
        await this.cartIcon.click();
    }
}
