import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input reflection', () => {
  it('does NOT reflect value property to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root;
    element.value = 'test-value';
    await page.waitForChanges();

    // The optimization removes reflect: true, so the attribute should NOT update
    expect(element.getAttribute('value')).toBeNull();
    // But the property should still be updated
    expect(element.value).toBe('test-value');
  });
});
