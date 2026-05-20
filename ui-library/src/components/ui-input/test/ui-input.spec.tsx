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

  it('should not reflect value property to DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input placeholder="Enter text"></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;

    // Set the property
    uiInput.value = 'new value';
    await page.waitForChanges();

    // Verify it works internally
    expect(uiInput.value).toBe('new value');

    // Ensure the attribute does NOT reflect to the DOM
    expect(uiInput.getAttribute('value')).toBeNull();
  });
});
