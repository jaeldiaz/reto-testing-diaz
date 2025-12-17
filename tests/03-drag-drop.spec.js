const { test, expect } = require('@playwright/test');

test('Drag and Drop - Droppable', async ({ page }) => {
  await page.goto('/droppable');

  const dropArea = page.locator('#droppableExample-tabpane-simple #droppable');
  const dropText = dropArea.locator('p');
  const draggable = page.locator('#droppableExample-tabpane-simple #draggable');

  // Verificar texto inicial
  await expect(dropText).toHaveText('Drop here');

  // Arrastrar y soltar
  await draggable.dragTo(dropArea);

  // Verificar texto después del drop
  await expect(dropText).toHaveText('Dropped!');

  // Verificar cambio de estilo/clase (DemoQA agrega la clase "ui-state-highlight")
  await expect(dropArea).toHaveClass(/ui-state-highlight/);

  // Screenshot del resultado
  await page.screenshot({
    path: 'screenshots/drag-drop-result.png',
    fullPage: true
  });
});
