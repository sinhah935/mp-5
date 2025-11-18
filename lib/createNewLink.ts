"use server";
import getCollection, { LINK_COLLECTION } from "@/db";
import { NewLink } from "@/types";

const vercel_link = "https://msinhah-url-shortener.vercel.app/"

export default async function createNewLink (
    url: string,
    alias: string,
): Promise<NewLink> {
    console.log("creating new post");
    const linkCollection = await getCollection(LINK_COLLECTION);
    const existingAlias = await linkCollection.findOne({ alias: alias });

    if(existingAlias) {
        throw new Error("This alias exists already\n");
    }
    const full_URL = vercel_link + alias;
    const p = {
        url: url,
        alias: alias,
        newLink: full_URL
    };

    const res = await linkCollection.insertOne({...p});

    if (!res.acknowledged)
    {
        throw new Error("DB insert failed");
    }

    return {...p, id: res.insertedId.toHexString()};
}