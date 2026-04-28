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

  it('updates value correctly on user input', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    // Explicitly cast page.root to HTMLElement
    const inputElement = page.root as HTMLElement;

    // simulate typing by setting property
    (inputElement as any).value = 'Hello';
    await page.waitForChanges();

    expect((inputElement as any).value).toBe('Hello');
    // Verify the attribute is not reflected to the DOM for performance
    expect(inputElement.getAttribute('value')).toBeNull();
  });
});
