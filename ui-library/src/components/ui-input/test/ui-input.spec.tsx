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

  it('passes value prop to inner input', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="test value"></ui-input>`,
    });
    const input = page.root.shadowRoot.querySelector('input');
    expect(input.getAttribute('value')).toBe('test value');
  });
});
