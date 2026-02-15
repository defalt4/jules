import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input reflection', () => {
  it('does NOT reflect value prop to attribute (performance optimization)', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="test"></ui-input>`,
    });

    const element = page.root;
    // Initial render
    expect(element.getAttribute('value')).toBe('test');

    // Update property
    element.value = 'new value';
    await page.waitForChanges();

    // Verify NO reflection (attribute remains 'test')
    expect(element.getAttribute('value')).toBe('test');

    // Verify property is updated
    expect(element.value).toBe('new value');
  });
});
