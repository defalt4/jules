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

    // Simulate setting the value programmatically
    const component = page.root;
    component.value = 'new value';
    await page.waitForChanges();

    // The inner input should have the value
    const innerInput = page.root.shadowRoot.querySelector('input');
    expect(innerInput.value).toBe('new value');

    // The host element should NOT have the attribute
    expect(component.hasAttribute('value')).toBe(false);
  });
});
