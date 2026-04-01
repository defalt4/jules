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

  it('does not reflect value to DOM attribute to avoid unnecessary updates', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input placeholder="Enter text" value="initial"></ui-input>`,
    });

    const el = page.root as HTMLUiInputElement;
    expect(el.getAttribute('value')).toBe('initial');

    el.value = 'new value';
    await page.waitForChanges();

    // The property should be updated
    expect(el.value).toBe('new value');
    // But the DOM attribute should not change (not reflected)
    expect(el.getAttribute('value')).toBe('initial');
  });
});
