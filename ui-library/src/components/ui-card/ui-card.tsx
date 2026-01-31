import { Component, h } from '@stencil/core';

@Component({
  tag: 'ui-card',
  styleUrl: 'ui-card.css',
  shadow: true,
})
export class UiCard {
  render() {
    return (
      <div class="ui-card">
        <slot></slot>
      </div>
    );
  }
}
