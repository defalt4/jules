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
      html: `<ui-input value="initial"></ui-input>`,
    });

    const element = page.root as HTMLUiInputElement;
    expect(element.getAttribute('value')).toBe('initial');

    element.value = 'updated';
    await page.waitForChanges();

    // The property should be updated
    expect(element.value).toBe('updated');
    // But the DOM attribute should remain the initial value, verifying `reflect: true` is removed
    expect(element.getAttribute('value')).toBe('initial');
  });
});
