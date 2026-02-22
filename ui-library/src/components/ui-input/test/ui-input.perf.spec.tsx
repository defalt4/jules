import { newSpecPage } from '@stencil/core/testing';
import { UiInput } from '../ui-input';

describe('ui-input performance', () => {
  it('updates value property without reflecting to attribute', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const input = page.root as any; // Cast to any to avoid TS errors
    const internalInput = page.root.shadowRoot.querySelector('input');

    // Simulate property change
    input.value = 'Hello';
    await page.waitForChanges();

    // Verify property update on the component instance
    expect(input.value).toBe('Hello');
    // Verify internal input value is updated
    expect(internalInput.value).toBe('Hello');

    // Verify attribute reflection (Should be NULL if not reflected)
    expect(page.root.getAttribute('value')).toBeNull();
  });
});
