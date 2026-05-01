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

  it('updates the internal input value when the property is changed', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const component = page.root as HTMLUiInputElement;
    component.value = 'test value';
    await page.waitForChanges();

    const input = page.root.shadowRoot.querySelector('input');
    expect(input.value).toBe('test value');

    // Assert that the DOM attribute on the host element is not updated (since reflect: false)
    expect(page.root.getAttribute('value')).toBeNull();
  });
});
