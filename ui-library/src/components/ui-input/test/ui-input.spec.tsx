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

  it('does not reflect value prop to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });
    const element = page.root;
    expect(element.getAttribute('value')).toBe('initial');

    element.value = 'updated';
    await page.waitForChanges();
    // Optimization: Attribute should NOT update to avoid DOM overhead
    expect(element.getAttribute('value')).toBe('initial');
    // But property MUST update
    expect(element.value).toBe('updated');
  });
});
