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

  it('does not reflect value to attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const element = page.root as HTMLUiInputElement;
    element.value = 'test value';
    await page.waitForChanges();

    // Ensure the property was updated
    expect(element.value).toBe('test value');

    // Ensure the DOM attribute was NOT updated
    expect(element.hasAttribute('value')).toBe(false);
  });
});
