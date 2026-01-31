import { newSpecPage } from '@stencil/core/testing';
import { UiCard } from '../ui-card';

describe('ui-card', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [UiCard],
      html: `<ui-card><p>Content</p></ui-card>`,
    });
    expect(page.root).toEqualHtml(`
      <ui-card>
        <mock:shadow-root>
          <div class="ui-card">
            <slot></slot>
          </div>
        </mock:shadow-root>
        <p>Content</p>
      </ui-card>
    `);
  });
});
