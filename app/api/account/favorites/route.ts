import { getFavoriteIds, setFavorite } from '@/lib/db';
import { withUser } from '@/lib/api-route';
import { id } from '@/lib/validate';

export const GET = withUser(async (_req, user) => ({ favorites: await getFavoriteIds(user.id) }));

export const POST = withUser(async (req, user) => {
  const { productId, favorite } = await req.json();
  await setFavorite(user.id, id(productId), Boolean(favorite));
});
