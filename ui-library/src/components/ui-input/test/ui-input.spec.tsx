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

  it('does not reflect value changes to the DOM attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    uiInput.value = 'new value';
    await page.waitForChanges();

    // Verify the property changed
    expect(uiInput.value).toBe('new value');
    // Verify the attribute did NOT change (it shouldn't be reflected to avoid DOM mutations)
    expect(uiInput.hasAttribute('value')).toBe(false);
  });
});
