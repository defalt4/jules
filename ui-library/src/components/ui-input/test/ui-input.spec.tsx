import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input', () => {
  it('does not reflect value to attribute for better performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });

    // The initial attribute remains 'initial'
    expect(page.root.getAttribute('value')).toBe('initial');

    const uiInput = page.root as HTMLUiInputElement;
    uiInput.value = 'updated';
    await page.waitForChanges();

    // The property was updated
    expect(uiInput.value).toBe('updated');
    // But the DOM attribute should NOT have been updated (no reflect)
    expect(page.root.getAttribute('value')).toBe('initial');
  });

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
});
