import { TEST_DATA } from '../../data/test-data';
import { expect,test } from '../../helpers/fixtures';


test.describe('Product tests', () => {
  test.beforeEach(async ({ page, navigationPage }) => {
    await page.goto('/');
    await navigationPage.navigateTo('Products');
    await expect(page).toHaveURL(/products/);
  });
  test('[AU-2] Products - Should search for a product and verify search results', async ({
    productsPage,
  }) => {
    await expect(productsPage.productsHeader).toBeVisible();
    await expect(productsPage.searchField).toBeVisible();
    await productsPage.searchProduct('green');
    await expect(productsPage.searchedProductsHeader).toBeVisible();
    const searchResults = productsPage.getSearchResults();
    await expect(searchResults).toHaveCount(3);
    for (const product of await searchResults.all()) {
      await expect(product).toHaveText(/green/i);
    }
  });
  test('[AU-3] Products - Should add multiple products to cart and verify cart information', async ({
    page,
    productsPage,
    viewCartPage,
  }) => {
    await productsPage.addProductToCart(TEST_DATA.products.menTshirt.title);
    await expect(productsPage.cartModalHeading).toBeVisible();
    await expect(productsPage.viewCartModalLink).toBeVisible();
    await expect(productsPage.continueShoppingButton).toBeVisible();
    await productsPage.continueShopping();
    await expect(productsPage.cartModal).not.toBeVisible();

    await productsPage.addProductToCart(TEST_DATA.products.winterTop.title);
    await productsPage.continueShopping();

    await productsPage.addProductToCart(TEST_DATA.products.fancyGreenTop.title);
    await productsPage.viewCartFromModal();
    await expect(page).toHaveURL(/view_cart/);

    await expect(viewCartPage.getProductTableRow(TEST_DATA.products.menTshirt.title)).toBeVisible();
    await expect(viewCartPage.getProductTableRow(TEST_DATA.products.winterTop.title)).toBeVisible();
    await expect(
      viewCartPage.getProductTableRow(TEST_DATA.products.fancyGreenTop.title)
    ).toBeVisible();

    await expect(viewCartPage.getProductQuantity(TEST_DATA.products.menTshirt.title)).toHaveText(
      '1'
    );
    await expect(viewCartPage.getProductQuantity(TEST_DATA.products.winterTop.title)).toHaveText(
      '1'
    );
    await expect(
      viewCartPage.getProductQuantity(TEST_DATA.products.fancyGreenTop.title)
    ).toHaveText('1');

    await expect(viewCartPage.getProductPrice(TEST_DATA.products.menTshirt.title)).toHaveText(
      TEST_DATA.products.menTshirt.price
    );
    await expect(viewCartPage.getProductPrice(TEST_DATA.products.winterTop.title)).toHaveText(
      TEST_DATA.products.winterTop.price
    );
    await expect(viewCartPage.getProductPrice(TEST_DATA.products.fancyGreenTop.title)).toHaveText(
      TEST_DATA.products.fancyGreenTop.price
    );
  });

  test('[AU-4] Products - Should remove a product from the cart and verify updated cart', async ({
    page,
    productsPage,
    viewCartPage,
    navigationPage,
  }) => {
    await productsPage.addProductToCart(TEST_DATA.products.menTshirt.title);
    await productsPage.continueShopping();

    await productsPage.addProductToCart(TEST_DATA.products.stylishDress.title);
    await productsPage.continueShopping();

    await navigationPage.navigateTo('Cart');
    await expect(page).toHaveURL(/view_cart/);

    await expect(viewCartPage.getProductTableRow(TEST_DATA.products.menTshirt.title)).toBeVisible();
    await expect(
      viewCartPage.getProductTableRow(TEST_DATA.products.stylishDress.title)
    ).toBeVisible();

    await viewCartPage.removeProductFromCart(TEST_DATA.products.menTshirt.title);
    await expect(
      viewCartPage.getProductTableRow(TEST_DATA.products.menTshirt.title)
    ).not.toBeVisible();
    await expect(
      viewCartPage.getProductTableRow(TEST_DATA.products.stylishDress.title)
    ).toBeVisible();
  });

  test('[AU-6] Products - Should add product to cart and verify new price', async ({
    page,
    productsPage,
    viewCartPage,
  }) => {
    await productsPage.addProductToCart(TEST_DATA.products.menTshirt.title);
    await productsPage.viewCartFromModal();
    await expect(page).toHaveURL(/view_cart/);

    await expect(viewCartPage.getProductPrice(TEST_DATA.products.menTshirt.title)).toHaveText(
      'Rs. 600'
    );
  });
});
