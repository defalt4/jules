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

  it('does not reflect the value property to the DOM attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const root = page.root as HTMLUiInputElement;
    expect(root.getAttribute('value')).toBe('initial');

    root.value = 'updated';
    await page.waitForChanges();

    // The property should be updated, but the attribute should remain unchanged
    expect(root.value).toBe('updated');
    expect(root.getAttribute('value')).toBe('initial');
  });
});
