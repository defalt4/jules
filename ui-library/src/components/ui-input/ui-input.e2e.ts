import { newE2EPage } from '@stencil/core/testing';

describe('ui-input', () => {
  it('should update value property but NOT reflect to attribute when typing', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-input></ui-input>');

    const element = await page.find('ui-input');
    const input = await page.find('ui-input >>> input');

    await input.type('hello');
    await page.waitForChanges();

    // Property should update
    const value = await element.getProperty('value');
    expect(value).toBe('hello');

    // Attribute should NOT update (optimization verification)
    const attr = await element.getAttribute('value');
    expect(attr).toBeNull();
  });
});
