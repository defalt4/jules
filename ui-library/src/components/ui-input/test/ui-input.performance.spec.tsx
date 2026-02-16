import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input performance', () => {
  it('does not reflect value property to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root;
    if (!element) {
        throw new Error('element not found');
    }

    // Set the property
    element.value = 'test-value';
    await page.waitForChanges();

    // Assert that the attribute is NOT updated
    // This expectation should fail initially because reflect: true is set
    expect(element.getAttribute('value')).toBeNull();
  });
});
