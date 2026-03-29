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

  it('updates the value property correctly', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });
    const el = page.root as HTMLUiInputElement;
    expect(el.value).toBe('initial');
    expect(el.getAttribute('value')).toBe('initial');

    el.value = 'updated';
    await page.waitForChanges();

    expect(el.value).toBe('updated');
    // Attribute should remain unchanged since reflect is false
    expect(el.getAttribute('value')).toBe('initial');
  });
});
