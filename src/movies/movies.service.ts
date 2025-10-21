import { Injectable } from '@nestjs/common';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [];

  getAll(): Movie[] {
    return this.movies;
  }

  getOne(id: string): Movie | undefined {
    return this.movies.find((movie) => movie.id === +id);
  }

  deleteOne(id: string): boolean {
    return !!this.movies.filter((movie) => movie.id !== +id);
  }

  create(movieDate) {
    this.movies.push({
      id: this.movies.length + 1,
      ...movieDate,
    });
  }
}
