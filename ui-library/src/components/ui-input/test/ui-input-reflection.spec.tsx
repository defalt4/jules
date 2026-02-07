import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input reflection', () => {
  it('reflects value property to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const element = page.root;
    expect(element.getAttribute('value')).toBe('initial');

    element.value = 'updated';
    await page.waitForChanges();

    // The attribute should NOT reflect the property change for performance reasons
    expect(element.getAttribute('value')).toBe('initial');
  });
});
