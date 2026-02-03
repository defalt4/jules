import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'ui-input',
  styleUrl: 'ui-input.css',
  shadow: true,
})
export class UiInput {
  /**
   * Performance optimization: reflect: false (default)
   * The 'value' attribute is not reflected to the DOM to avoid
   * unnecessary DOM updates on every keystroke.
   */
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
