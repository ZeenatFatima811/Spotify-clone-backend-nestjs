// import { Inject, Injectable, Scope } from '@nestjs/common';
// import type { Connection } from 'src/common/constants/connection';

// @Injectable({
// scope: Scope.TRANSIENT,
// })
// export class SongsService {
//     //local db
//     // local array

//     private readonly songs: any[] = [];

// create(song: any) {
//     // Save the songs in the database
//   this.songs.push(song);
//   return this.songs;
// }
//     findAll(){
//         //fetch all the songs from the database
//         // Error come while fetching the data from db
//         return this.songs;
//     }
// }

import { ConsoleLogger, Injectable, NotFoundException } from '@nestjs/common';
import { DeleteResult, In, Repository, UpdateResult } from 'typeorm';
import {
  paginate,
  Pagination,
  IPaginationOptions,
} from 'nestjs-typeorm-paginate';

import { Song } from './song.entity';
import { CreateSongDTO } from './dto/create-song-dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateSongDto } from './dto/update-song-dto';
import { Artist } from 'src/artists/artist.entity';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songsRepository: Repository<Song>,
    @InjectRepository(Artist)
    private artistsRepository: Repository<Artist>,
  ) {}

  async create(songDTO: CreateSongDTO): Promise<Song> {
    const song = new Song();
    song.title = songDTO.title;
    song.duration = songDTO.duration;
    song.lyrics = songDTO.lyrics;
    song.releasedDate = songDTO.releasedDate;

    console.log(songDTO.artists);

    // find all the artits on the based on ids
    const artists = await this.artistsRepository.findBy({
      id: In(songDTO.artists),
    });
    console.log(artists);
    //set the relation with artist and songs
    song.artists = artists;

    return this.songsRepository.save(song);
  }

  findAll(): Promise<Song[]> {
    return this.songsRepository.find();
  }

  async findOne(id: number): Promise<Song> {
    const song = await this.songsRepository.findOneBy({ id });

    if (!song) {
      throw new NotFoundException('Song not found');
    }

    return song;
  }

  remove(id: number): Promise<DeleteResult> {
    return this.songsRepository.delete(id);
  }

  update(id: number, recordToUpdate: UpdateSongDto): Promise<UpdateResult> {
    return this.songsRepository.update(id, recordToUpdate);
  }

  async paginate(options: IPaginationOptions): Promise<Pagination<Song>> {
    const queryBuilder = this.songsRepository.createQueryBuilder('c');
    queryBuilder.orderBy('c.releasedDate', 'DESC');

    return paginate<Song>(queryBuilder, options);
  }
}
