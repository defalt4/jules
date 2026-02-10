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

  it('does NOT reflect value property to attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const el = page.root;
    el.value = 'test value';
    await page.waitForChanges();

    // Performance: Attribute should NOT update to avoid layout thrashing
    expect(el.getAttribute('value')).toBeNull();

    // Internal input value SHOULD update
    const input = page.root.shadowRoot.querySelector('input');
    expect(input.value).toBe('test value');
  });
});
