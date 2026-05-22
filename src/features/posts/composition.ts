/**
 * Presentation/Application Bridge: Post Composition
 * 
 * หน้าที่: Composition Root สำหรับสร้าง Use Cases ทั้งหมดของ Post และฉีด DrizzlePostRepository เข้าไป
 */

import { DrizzlePostRepository } from "./infrastructure/repositories/drizzle-post-repository";
import { CreatePost } from "./application/use-cases/create-post";
import { UpdatePost } from "./application/use-cases/update-post";
import { DeletePost } from "./application/use-cases/delete-post";
import { PublishPost } from "./application/use-cases/publish-post";
import { ListPublishedPosts } from "./application/use-cases/list-published-posts";
import { ListAllPosts } from "./application/use-cases/list-all-posts";
import { GetPostBySlug } from "./application/use-cases/get-post-by-slug";
import { GetPostById } from "./application/use-cases/get-post-by-id";

export function makePostUseCases() {
  const repo = new DrizzlePostRepository();
  return {
    createPost: new CreatePost(repo),
    updatePost: new UpdatePost(repo),
    deletePost: new DeletePost(repo),
    publishPost: new PublishPost(repo),
    listPublished: new ListPublishedPosts(repo),
    listAll: new ListAllPosts(repo),
    getBySlug: new GetPostBySlug(repo),
    getById: new GetPostById(repo),
  };
}
