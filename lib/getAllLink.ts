import getCollection, { LINK_COLLECTION } from "@/db";
import { NewLink } from "@/types";

export default async function getAllLinks(): Promise<NewLink[]> {
    const postsCollection = await getCollection(LINK_COLLECTION);
    const data = await postsCollection.find().toArray();

    const posts: NewLink[] = data.map((p) => ({
        id: p._id.toHexString(),
        url: p.url,
        alias: p.alias,
        newLink: p.full_URL,
    }));
    return posts.reverse();
}