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

    const component = page.root as HTMLUiInputElement;
    component.value = 'new text';
    await page.waitForChanges();

    // The property should be updated
    expect(component.value).toBe('new text');

    // The DOM attribute should NOT reflect the value to avoid unnecessary mutations
    expect(component.getAttribute('value')).toBeNull();
  });
});
