import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  getPosts(): string {
    return 'Hello Doanh!';
  }

  createPost(body: any): string {
    return `Post created with data: ${JSON.stringify(body)}`;
  }

  getPostById(id: string): string {
    return `This action returns a post by ${id}`;
  }
}
