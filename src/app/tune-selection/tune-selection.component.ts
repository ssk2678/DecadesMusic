import { MusicAPIService } from './../MusicAPI/music-api.service';
import { YouTubeSearchAPIService } from './../YouTubeSearchAPI/you-tube-search-api.service'
import { Component, OnInit, Input, Output, EventEmitter, SimpleChanges } from '@angular/core';
import { Artist } from './../../models/artist.model';
import { Song } from './../../models/song.model';
import { YoutubeVideo} from '../../models/youTubeVideo.model';
import { finalize } from 'rxjs/operators';


@Component({
  selector: 'tune-selection',
  templateUrl: './tune-selection.component.html',
  styleUrls: ['./tune-selection.component.css']
})
export class TuneSelectionComponent implements OnInit {

  errorMessage: string;  
  public Artists: Artist[];
  public Songs: Song[];
  public Videos: YoutubeVideo;

  @Input() decadeValue = "";
  @Output() msgToVideoResults = new EventEmitter<any>();  
  @Output() msgToHeaderArtistLoadCompletion = new EventEmitter<any>();

  selectedArtist;
  selectedSong;
  selectedResultQuantity;
  
  
  constructor(private musicAPIService: MusicAPIService, private youTubeAPIService: YouTubeSearchAPIService) { }

  ngOnInit(): void {
    

  }

  ngOnChanges(changes: SimpleChanges){
    
      const chng = changes['decadeValue'];      
    
      if (chng && chng.currentValue !== undefined && chng.currentValue !== '') {
        this.GetArtistsByDecade(+chng.currentValue);
    }
      
    
  }

  GetArtistsByDecade(decadeId: number) {     
       
    this.musicAPIService
      .GetArtistsByDecade(decadeId)
      .pipe(finalize(() => this.msgToHeaderArtistLoadCompletion.emit(false)))
      .subscribe({
        next: (res) => (this.Artists = res),
        error: (err) => (this.errorMessage = err)
      });
        
  }

  GetSongsByArtistAndDecade()  {
    
    this.musicAPIService
      .GetSongsByArtistAndDecade(this.selectedArtist.artistID, +this.decadeValue)
      .subscribe({
        next: (res) => (this.Songs = res),
        error: (err) => (this.errorMessage = <any>err)
      });
    
  }

  SearchYoutubeVideos(){
    this.youTubeAPIService
      .GetYoutubeVideos(
        this.selectedArtist.artistName + ' ' + this.selectedSong.songName,
        +this.selectedResultQuantity
      )
      .subscribe({
        next: (res) => {
          this.Videos = res;
          this.MessageToVideoResultsComponent();
        },
        error: (err) => (this.errorMessage = <any>err)
      });                                   
  }

  MessageToVideoResultsComponent()
  {
    this.msgToVideoResults.emit(this.Videos) 
  } 

}
