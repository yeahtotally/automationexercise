import { Locator, Page } from '@playwright/test';

export class ProductsPage {
  private page: Page;
  public productsHeader: Locator;
  public searchedProductsHeader: Locator;
  public searchField: Locator;
  private submitSearch: Locator;
  public cartModal: Locator;
  public viewCartModalLink: Locator;
  public continueShoppingButton: Locator;
  public cartModalHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeader = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsHeader = page.getByRole('heading', { name: 'Searched Products' });
    this.searchField = page.getByPlaceholder('Search Product');
    this.submitSearch = page.locator('#submit_search');
    this.cartModal = page.locator('#cartModal');
    this.viewCartModalLink = this.cartModal.getByRole('link', { name: 'View Cart' });
    this.continueShoppingButton = this.cartModal.getByRole('button', { name: 'Continue Shopping' });
    this.cartModalHeading = this.cartModal.getByRole('heading', { name: 'Added!' });
  }

  async searchProduct(productName: string) {
    await this.searchField.fill(productName);
    await this.submitSearch.click();
  }

  getSearchResults() {
    return this.page.locator('.productinfo p');
  }

  async addProductToCart(productName: string) {
    const productCard = this.page.locator('.single-products').filter({ hasText: productName });
    await productCard.hover();
    await productCard.locator('.product-overlay').getByText('Add to cart').click();
  }

  async viewCartFromModal() {
    await this.viewCartModalLink.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}
