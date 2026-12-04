import { httpClient } from '@/shared/api/httpClient';

/** DTO: GET /users/:id */
interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  image: string;
}

export interface Author {
  id: number;
  displayName: string;
  username: string;
  imageUrl: string;
}

function toAuthor(dto: ApiUser): Author {
  return {
    id: dto.id,
    displayName: `${dto.firstName} ${dto.lastName}`,
    username: dto.username,
    imageUrl: dto.image,
  };
}

export const userRepository = {
  async getById(id: number, signal?: AbortSignal): Promise<Author> {
    const dto = await httpClient.get<ApiUser>(`/users/${id}`, {
      signal,
      query: { select: 'id,firstName,lastName,username,image' },
    });
    return toAuthor(dto);
  },
};
