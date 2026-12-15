import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'dmheader',
  templateUrl: './dmheader.component.html',
  styleUrls: ['./dmheader.component.css'],
  
})
export class DmheaderComponent implements OnInit  {

  public decadesMusicLOGO = "assets/images/DMLogoTwo.png";
  public decadesMusicLoadingIcon = "assets/images/TrebleClefLoader.gif";  

  @Input() loadingVisible: boolean = false;  
  @Output() decadeLinkClicked = new EventEmitter<string>();
  

  ngOnInit() {}

   
  SendDecadeId(decadeValue: string){    
    
    this.decadeLinkClicked.emit(decadeValue);    
    
  }
}
