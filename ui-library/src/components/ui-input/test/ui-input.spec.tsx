import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: '<ui-input placeholder="Enter text"></ui-input>',
    });
    expect(page.root).toEqualHtml(`
      <ui-input placeholder="Enter text">
        <mock:shadow-root>
          <input class="ui-input" placeholder="Enter text" type="text">
        </mock:shadow-root>
      </ui-input>
    `);
  });

  it('does not reflect value property changes to DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: '<ui-input></ui-input>',
    });

    page.root.value = 'new value';
    await page.waitForChanges();

    // Without reflect: true, it should equal this
    expect(page.root).toEqualHtml(`
      <ui-input>
        <mock:shadow-root>
          <input class="ui-input" type="text" value="new value">
        </mock:shadow-root>
      </ui-input>
    `);
  });
});
