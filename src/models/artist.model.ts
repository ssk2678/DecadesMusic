export class Artist {
    artistId: number;
    artistName: string;
    dateAdded: Date;
    dateModified: Date;
    
    constructor(obj?: any) {
        this.artistId = obj && obj.ArtistId         || null;
        this.artistName = obj && obj.ArtistName     || null;
        this.dateAdded = obj && obj.DateAdded       || null;
        this.dateModified = obj && obj.DateModified || null;
    }

}