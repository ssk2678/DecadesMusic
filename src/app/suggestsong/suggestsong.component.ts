import { Component, OnInit } from '@angular/core';
import { MusicAPIService } from './../MusicAPI/music-api.service';
import { SongSuggestion } from 'src/models/songsuggestion.model';
import { Song } from 'src/models/song.model';

@Component({
  selector: 'suggestsong',
  templateUrl: './suggestsong.component.html',
  styleUrls: ['./suggestsong.component.css']
})
export class SuggestsongComponent implements OnInit {

  suggestedArtist;
  suggestedSong;
  suggestedDecadeSelect;

  successLabelVisible = false;
  failureLabelVisible = false;

  successMessage = '';
  failureMessage = '';

  constructor(private musicAPIService: MusicAPIService) { }

  ngOnInit(): void {
  }

  InsertSongSuggestion(): void {

    var songSuggestion: SongSuggestion = new SongSuggestion(this.suggestedArtist, this.suggestedSong, this.suggestedDecadeSelect);    

    this.musicAPIService.InsertSongSuggestion(songSuggestion).subscribe({
      next: (data: any) => {
        console.log('Succeeded, result = ', data);
        
        this.successMessage = `Successfully added suggestion "${data.suggestedSongTitle}" by ${data.suggestedSongArtist} (ID: ${data.suggestedSongId})!`

        this.ClearFields();

        this.successLabelVisible = true;
        this.failureLabelVisible = false;

      },
      error: (err) => {
        console.error('Failed', err);

        const errorDetail = err.error?.message || err.message || 'Unknown error occurred.';
        this.failureMessage = `Submission failed: ${errorDetail}`;

        this.successLabelVisible = false;
        this.failureLabelVisible = true;
      }
  
    });    

  }

  ClearFields(): void {

      // Clear the fields on success
        this.suggestedArtist = '';
        this.suggestedSong = '';
        this.suggestedDecadeSelect = ''; // Or set to your default option value, e.g., '2'

  }

}
