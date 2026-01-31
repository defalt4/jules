import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'ui-button',
  styleUrl: 'ui-button.css',
  shadow: true,
})
export class UiButton {
  @Prop() label: string;
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';
  @Prop() disabled: boolean = false;

  render() {
    return (
      <button type={this.type} disabled={this.disabled} class="ui-btn">
        {this.label}
        <slot></slot>
      </button>
    );
  }
}
