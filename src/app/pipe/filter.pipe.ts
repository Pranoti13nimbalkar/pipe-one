import { Pipe, PipeTransform } from "@angular/core";
import { IPlayer } from "../model/players";


@Pipe({
    name: 'filter'
})

export class FilterPipe implements PipeTransform{
    transform(arr: IPlayer[],searchPlayer: string ) :IPlayer[]{
      if(!searchPlayer){
      return arr   
      }
      if(!arr){
        return []
      }
      let filterArr = arr.filter(player=> (player.team.concat(player.name).concat(player.role)).toLowerCase().includes(searchPlayer.toLowerCase()))
      return filterArr
    }

}