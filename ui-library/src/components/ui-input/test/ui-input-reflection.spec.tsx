import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('does not reflect value prop to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const element = page.root;
    expect(element.getAttribute('value')).toBe('initial');

    element.value = 'updated';
    await page.waitForChanges();

    // Verify optimization: attribute should NOT update
    expect(element.getAttribute('value')).toBe('initial');
    // But property should be updated
    expect(element.value).toBe('updated');
  });
});
