import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'ui-input',
  styleUrl: 'ui-input.css',
  shadow: true,
})
export class UiInput {
  // ⚡ Bolt: Removed reflect: true from value property
  // What: Stopped reflecting the 'value' property to the DOM attribute.
  // Why: Stencil updates the DOM attribute on every keystroke when reflect is true, causing unnecessary DOM writes.
  // Impact: Improves typing performance by reducing DOM operations per keystroke from 2 (property + attribute) to 1 (property only).
  // Measurement: Typing fast in the input feels more responsive, and DOM mutation observers will show fewer attribute changes.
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
