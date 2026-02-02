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

  it('should not reflect value prop to attribute for performance', async () => {
    const page = await newSpecPage({
      components: [UiInput],
      html: `<ui-input></ui-input>`,
    });

    const elm = page.root as HTMLElement;
    const component = page.rootInstance as UiInput;

    component.value = 'test value';
    await page.waitForChanges();

    // Verification: Attribute should NOT update (Performance optimization)
    expect(elm.getAttribute('value')).toBeNull();

    // Verification: Inner input value SHOULD update (Functional correctness)
    const innerInput = page.root.shadowRoot.querySelector('input');
    expect(innerInput.value).toBe('test value');
  });
});
