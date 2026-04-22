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

  it('handles value changes correctly', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    const inputEl = page.root!.shadowRoot!.querySelector('input');

    expect(uiInput.value).toBeUndefined();
    expect(inputEl!.value).toBe('');

    uiInput.value = 'test value';
    await page.waitForChanges();

    expect(uiInput.value).toBe('test value');
    expect(inputEl!.value).toBe('test value');

    // Assert that the value attribute is not reflected to the DOM element
    expect(uiInput.getAttribute('value')).toBeNull();
  });
});
