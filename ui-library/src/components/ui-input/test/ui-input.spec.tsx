import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input placeholder="Enter text"></ui-input>`,
    });
    expect(page.root).toEqualHtml(`
      <ui-input placeholder="Enter text">
        <mock:shadow-root>
          <input class="ui-input" placeholder="Enter text" type="text">
        </mock:shadow-root>
      </ui-input>
    `);
  });

  it('does not reflect value property to the DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    // Explicitly cast to element type to access component properties
    const el = page.root as HTMLUiInputElement;
    el.value = 'typed text';

    // Wait for changes to process
    await page.waitForChanges();

    // Value attribute should not be set on the host element
    expect(page.root.hasAttribute('value')).toBe(false);
    expect(page.root.getAttribute('value')).toBeNull();
  });
});
