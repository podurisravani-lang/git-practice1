import { test } from '@playwright/test';

test('Mouse Move Slider', async ({ page }) => {

  await page.goto('https://demoqa.com/slider');

  // wait for slider
  const slider = page.locator('input[type="range"]');
  await slider.waitFor();

  // get slider position
  const box = await slider.boundingBox();

  // move mouse to slider
  await page.mouse.move(
    box.x + box.width / 2,
    box.y + box.height / 2
  );

  await page.mouse.down();

  // move slider to right
  await page.mouse.move(
    box.x + box.width,
    box.y + box.height / 2,
    { steps: 10 }
  );

  await page.mouse.up();

  await page.waitForTimeout(3000);
});
