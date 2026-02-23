import { Component, Prop, h, Event, EventEmitter } from '@stencil/core';

@Component({
  tag: 'ui-input',
  styleUrl: 'ui-input.css',
  shadow: true,
})
export class UiInput {
  /**
   * The value of the input.
   * "reflect" is intentionally false to prevent attributes from syncing
   * during every keypress, which improves performance.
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
