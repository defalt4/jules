import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input performance', () => {
  it('initializes value from attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input value="initial"></ui-input>`,
    });
    expect(page.root.value).toBe('initial');
  });

  it('does not reflect value updates to attribute to avoid unnecessary DOM updates', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });
    const element = page.root;
    element.value = 'test';
    await page.waitForChanges();

    // Verify functionality: internal input has the value
    const input = element.shadowRoot.querySelector('input');
    expect(input.value).toBe('test');

    // Verify performance: host attribute is NOT updated
    // This reduces DOM operations on every keystroke
    expect(element.getAttribute('value')).toBeNull();
  });
});
