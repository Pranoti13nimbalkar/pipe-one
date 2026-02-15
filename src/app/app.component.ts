import { Component } from '@angular/core';
import { IPlayer } from './model/players';
import { PlayerArr } from './const/player';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'pipe-one';
newPLayerArr : IPlayer[]= PlayerArr
searchedValue:string =''
optionSerached: string= 'Search by Name'
optionArr:string[]=['By name', 'By Team','By Role']
  title1: string = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo quisquam blanditiis facere? Vitae atque at consequuntur ut autem magnam non!'
}
