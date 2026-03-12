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

  it('updates value property without reflecting to the DOM attribute (performance optimization)', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    // Cast to access component properties safely
    const cmp = page.root as HTMLUiInputElement;

    // Verify initial attribute
    expect(cmp.getAttribute('value')).toBe('initial');

    // Change property
    cmp.value = 'updated';
    await page.waitForChanges();

    // Verify property updated
    expect(cmp.value).toBe('updated');

    // Verify attribute did NOT update (optimization)
    expect(cmp.getAttribute('value')).toBe('initial');
  });
});
