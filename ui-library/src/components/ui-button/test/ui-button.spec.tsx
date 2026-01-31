import { newSpecPage } from '@stencil/core/testing';
import { UiButton } from '../ui-button';

describe('ui-button', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [UiButton],
      html: `<ui-button label="Click me"></ui-button>`,
    });
    expect(page.root).toEqualHtml(`
      <ui-button label="Click me">
        <mock:shadow-root>
          <button class="ui-btn" type="button">
            Click me
            <slot></slot>
          </button>
        </mock:shadow-root>
      </ui-button>
    `);
  });
});
