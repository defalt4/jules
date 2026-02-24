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

  it('does not reflect value property to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="test"></ui-input>`,
    });

    const element = page.root;
    expect(element.getAttribute('value')).toBe('test');

    element.value = 'updated';
    await page.waitForChanges();

    expect(element.getAttribute('value')).toBe('test');
  });
});
