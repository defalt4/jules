import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input reflection', () => {
  it('does NOT reflect value property to attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root;
    // Set the property
    element.value = 'optimized-value';
    await page.waitForChanges();

    // Verify optimization: value attribute should NOT be present or updated on the host
    expect(element.getAttribute('value')).toBeNull();

    // Verify functionality: internal input should still have the value
    const input = element.shadowRoot.querySelector('input');
    expect(input.value).toBe('optimized-value');
  });
});
