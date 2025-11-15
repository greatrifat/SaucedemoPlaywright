export class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItemName = page.locator('.inventory_item_name').first();
    }

    async getCartItemName() {
        await this.cartItemName.waitFor();
        return await this.cartItemName.textContent();
    }
}
