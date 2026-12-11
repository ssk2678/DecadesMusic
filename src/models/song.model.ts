export class Song{
    songId: number;
    songName: string;
    songArtistId: number;
    songDecadeId: number;
    dateAdded: Date;
    dateModified: Date;


    constructor(obj?: any) {
        this.songId = obj && obj.SongId             || null;
        this.songName = obj && obj.SongName         || null;
        this.songArtistId = obj && obj.SongArtistId || null;
        this.songDecadeId = obj && obj.SongDecadeId || null;
        this.dateAdded = obj && obj.DateAdded       || null;
        this.dateModified = obj && obj.DateModified || null;
    }
}