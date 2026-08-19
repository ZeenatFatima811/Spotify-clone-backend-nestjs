import { User } from "src/users/user.entity";
import {
  Entity,
  JoinColumn,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Song } from "src/songs/song.entity";

@Entity("artists")
export class Artist {
  @PrimaryGeneratedColumn()
  id!: number;

  // A user can register as an artist
  // Each artist will have only one user profile
  @OneToOne(() => User)
  @JoinColumn()
  user!: User;

  @ManyToMany(() => Song, (song) => song.artists)
  songs!: Song[];
}