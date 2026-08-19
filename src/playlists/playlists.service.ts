import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Playlist } from './playlist.entity';
import { In, Repository } from 'typeorm';
import { CreatePlayListDto } from './dto/create-playlist-dto';
import { Song } from 'src/songs/song.entity';
import { User } from 'src/users/user.entity';
@Injectable()
export class PlayListsService {
  constructor(
    @InjectRepository(Playlist)
    private playListRepo: Repository<Playlist>,
    @InjectRepository(Song)
    private songsRepo: Repository<Song>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}
  async create(playListDTO: CreatePlayListDto): Promise<Playlist> {
    const playList = new Playlist();
    playList.name = playListDTO.name;
    // songs will be the array of IDs that we are getting from the DTO object
    // const songs = await this.songsRepo.findByIds(playListDTO.songs);
    const songs = await this.songsRepo.findBy({
      id: In(playListDTO.songs),
    });
    //Set the relation for the songs with the playlist entity
    playList.songs = songs;
    // A user will be the ID of the user we are getting from the request
    //When we implemented the user authentication this id will become the logged
    // const user = await this.userRepo.findOneBy({ id: playListDTO.user });
    // playList.user = user;
    const user = await this.userRepo.findOneBy({
      id: playListDTO.user,
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    playList.user = user;
    return this.playListRepo.save(playList);
  }
}
