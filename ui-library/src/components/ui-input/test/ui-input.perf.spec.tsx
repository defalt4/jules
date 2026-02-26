import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('does NOT reflect value property to attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root;
    element.value = 'test-value';
    await page.waitForChanges();

    // Verify property is updated
    expect(element.value).toBe('test-value');

    // Verify attribute is NOT updated (performance optimization)
    expect(element.getAttribute('value')).toBeNull();
  });
});
