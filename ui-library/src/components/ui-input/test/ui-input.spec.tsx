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

  it('does not reflect value to the DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    expect(uiInput.getAttribute('value')).toBe('initial');

    uiInput.value = 'changed';
    await page.waitForChanges();

    // The attribute should not be updated to 'changed'
    expect(uiInput.getAttribute('value')).toBe('initial');
  });
});
