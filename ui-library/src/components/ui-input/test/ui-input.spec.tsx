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

  it('does not reflect value changes to the DOM attribute (performance)', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    uiInput.value = 'new text';
    await page.waitForChanges();

    // Verify the value was updated internally but the DOM attribute wasn't added
    expect(uiInput.value).toBe('new text');
    expect(uiInput.getAttribute('value')).toBeNull();
  });
});
