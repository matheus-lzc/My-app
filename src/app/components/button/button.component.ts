import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() buttonText: string = ''; // Define o texto do botão
  @Input() buttonStyle: 'white' | 'purple' = 'white'; // Define o estilo do botão
  @Input() isDisabled: boolean = false; // Define se o botão está desabilitado

  @Output() buttonClickedEmite = new EventEmitter<void>();

  onButtonClicked() {
    this.buttonClickedEmite.emit(); // Emite o evento quando o botão é clicado
  }
}


