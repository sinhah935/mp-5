"use client"
import { NewLink } from "@/types";
import {useEffect, useState} from "react";
import NewLinkForm from "@/component/NewLinkForm";
import LinkPreview from "@/component/LinkPreview";
import Header from "@/component/main/Header";

export default function PostsDisplay({inputLinks}: {inputLinks: NewLink[]}) {
    const [links, setLinks] = useState(inputLinks);
    const lastLink = links.length > 0 ? links[links.length - 1] : null;
    useEffect(() => {
        console.log(links);
    }, [links]);

    return (

        <div className="flex flex-col items-center gap-y-6" >
            <Header/>
            <NewLinkForm
                append={
                    (newLink: NewLink) => {
                        setLinks([...links, newLink])
                    }
                }
                existingLinks={links}
            />
            {lastLink && <LinkPreview link={lastLink} />}


        </div>
    );
}