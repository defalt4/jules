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

  it('does not reflect value to DOM attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const inputEl = page.root as HTMLUiInputElement;
    inputEl.value = 'new text';
    await page.waitForChanges();

    // Value should be updated in the property
    expect(inputEl.value).toBe('new text');
    // But it should not be reflected to the DOM attribute
    expect(inputEl.getAttribute('value')).toBeNull();
  });
});
