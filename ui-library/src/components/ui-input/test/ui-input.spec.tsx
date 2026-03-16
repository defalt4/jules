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
      html: `<ui-input></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    uiInput.value = 'new value';
    await page.waitForChanges();

    // The value property should be set
    expect(uiInput.value).toBe('new value');
    // But it should not be reflected as an attribute on the host element
    expect(uiInput.hasAttribute('value')).toBe(false);
  });
});
