
import { Component, SimpleChanges} from '@angular/core';
import { Router } from '@angular/router';
import { YoutubeVideo } from 'src/models/youTubeVideo.model';
import { Observable } from 'rxjs';
import { Artist } from '../models/artist.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'DecadesMusic';  
  
  DecadeId: string;  
  videosFromTuneSelectionToVideoResults : YoutubeVideo;
  visible: boolean = true;
  aboutVisible: boolean = false;
  suggestASongVisible: boolean = false;
  musicLoadingIconVisible = false;
   

  constructor(private router: Router)
  {
    
  }

  ngOnInit() {
    this.router.navigate(['']);   
   
  }

  FwdVideosFromTuneSelectionToVideoResults($event: YoutubeVideo) {
    this.videosFromTuneSelectionToVideoResults = $event;
    
  } 

  onArtistsLoadingChange(isLoading: boolean){
    this.musicLoadingIconVisible = isLoading;
  }
  

  DecadeLinkHandler(decadeId: string)
  {    
    this.DecadeId = decadeId;
    this.visible = true;
    this.aboutVisible = false;
    this.suggestASongVisible = false;
    this.musicLoadingIconVisible = true;
  } 
 


  public btnAboutClick(msg: string){
        
    this.router.navigateByUrl(msg).then((e) => {
      if (e && msg !== 'suggestsong') {
        this.visible = false;
        this.suggestASongVisible = false;
        this.aboutVisible = true;
        this.musicLoadingIconVisible = false;
      }
    });

  }

  public btnSuggestASongClick(msg: string){
      
     this.router.navigateByUrl(msg).then((e) => {
      if (e && msg !== 'about') {
        this.visible = false;
        this.suggestASongVisible = true;
        this.aboutVisible = false;
        this.musicLoadingIconVisible = false;
      }
    });
  }

  public btnGetSongVideosClick(){
    
    this.router.navigateByUrl('/').then((e) => {
      if (e) {
        this.visible = true;
        this.aboutVisible = false;
        this.suggestASongVisible = false;
      }
    });
  }

}
