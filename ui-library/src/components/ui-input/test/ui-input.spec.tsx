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

  it('updates value property without reflecting to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    const uiInput = page.root as HTMLUiInputElement;
    expect(uiInput.getAttribute('value')).toBe('initial');

    // Change property
    uiInput.value = 'updated';
    await page.waitForChanges();

    // Attribute should not change because reflect is false
    expect(uiInput.getAttribute('value')).toBe('initial');
  });
});
