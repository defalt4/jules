import { newE2EPage } from '@stencil/core/testing';

describe('ui-input', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-input></ui-input>');

    const element = await page.find('ui-input');
    expect(element).toHaveClass('hydrated');
  });

  it('does not reflect value prop to attribute (performance optimization)', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-input></ui-input>');

    const element = await page.find('ui-input');
    const input = await page.find('ui-input >>> input');

    await input.type('hello');
    await page.waitForChanges();

    // Check if the property is updated
    expect(await element.getProperty('value')).toBe('hello');

    // Check if the attribute is NOT updated (reflection disabled for performance)
    const valueAttr = await element.getAttribute('value');
    expect(valueAttr).toBeNull();
  });

  it('emits valueChange event', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-input></ui-input>');

    const element = await page.find('ui-input');
    const input = await page.find('ui-input >>> input');
    const valueChange = await element.spyOnEvent('valueChange');

    await input.type('hello');
    await page.waitForChanges();

    expect(valueChange).toHaveReceivedEventDetail('hello');
  });
});
