import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input reflection', () => {
  it('does NOT reflect value prop to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    // Check if the attribute is present on the host (because it was in HTML)
    expect(page.root.getAttribute('value')).toBe('initial');

    // Update the property
    page.rootInstance.value = 'updated';
    await page.waitForChanges();

    // Check if the attribute is NOT updated (performance optimization)
    expect(page.root.getAttribute('value')).toBe('initial');

    // Check if the property is updated
    expect(page.rootInstance.value).toBe('updated');
  });
});
