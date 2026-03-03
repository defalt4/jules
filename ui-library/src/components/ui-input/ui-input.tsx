import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'ui-input',
  styleUrl: 'ui-input.css',
  shadow: true,
})
export class UiInput {
  // ⚡ Bolt Performance Optimization: Removed `reflect: true` from the `value` property.
  // The `value` property changes frequently on user input. Reflecting it to the DOM
  // attribute causes unnecessary DOM updates and re-renders, impacting performance.
  @Prop({ mutable: true }) value: string;
  @Prop() placeholder: string;
  @Prop() type: string = 'text';

  @Event() valueChange: EventEmitter<string>;

  private onInput = (ev: Event) => {
    const input = ev.target as HTMLInputElement | null;
    if (input) {
      this.value = input.value;
      this.valueChange.emit(this.value);
    }
  };

  render() {
    return (
      <input
        class="ui-input"
        type={this.type}
        value={this.value}
        placeholder={this.placeholder}
        onInput={this.onInput}
      />
    );
  }
}
