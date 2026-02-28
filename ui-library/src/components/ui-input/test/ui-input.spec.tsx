import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('does not reflect value to DOM attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    // Change the value property
    page.root.value = 'updated';
    await page.waitForChanges();

    // Attribute should NOT be updated (DOM optimization)
    expect(page.root.getAttribute('value')).toBe('initial');
    // But property should be updated
    expect(page.root.value).toBe('updated');
  });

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
});
