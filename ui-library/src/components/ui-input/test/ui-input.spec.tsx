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

  it('does not reflect value property to DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root as HTMLUiInputElement;
    expect(element.getAttribute('value')).toBeNull();

    element.value = 'new text';
    await page.waitForChanges();

    expect(element.getAttribute('value')).toBeNull();
  });
});
