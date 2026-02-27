import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('should NOT reflect the value attribute to the DOM', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const element = page.root;
    // Initial value is still set because it's in the HTML
    expect(element.getAttribute('value')).toBe('initial');

    element.value = 'changed';
    await page.waitForChanges();

    // After changing the property, the attribute should NOT update because reflect is false
    expect(element.getAttribute('value')).toBe('initial');
  });
});
