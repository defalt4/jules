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

  it('does not reflect value to DOM attribute to prevent expensive mutations', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const el = page.root as HTMLUiInputElement;
    el.value = 'new text';
    await page.waitForChanges();

    expect(el.hasAttribute('value')).toBe(false);
  });
});
