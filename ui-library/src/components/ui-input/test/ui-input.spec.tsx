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

  it('updates value property without reflecting to DOM attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const hostElement = page.root as HTMLUiInputElement;
    expect(hostElement.value).toBe('initial');
    // Ensure the attribute exists initially since we provided it in HTML
    expect(hostElement.getAttribute('value')).toBe('initial');

    hostElement.value = 'updated';
    await page.waitForChanges();

    // The property should be updated
    expect(hostElement.value).toBe('updated');
    // But the DOM attribute should not reflect the change due to the removal of reflect: true
    expect(hostElement.getAttribute('value')).toBe('initial');
  });
});
