import { Pipe, PipeTransform } from "@angular/core";



@Pipe({
    name: 'wordLimit'
})

export class SummaryWordPipe implements PipeTransform{


    transform(value: string, limit:number= 12): string {
         return value.split(' ').splice(0,limit).join(' ') + '...'
    }

}