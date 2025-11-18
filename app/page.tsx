import getAllLinks from "@/lib/getAllLink";
import PostsDisplay from "@/component/LinkDisplay";
import Header from "@/component/main/Header";

export default async function Home() {
    const links = await getAllLinks();

    return (
        <div className="flex flex-col  items-center bg-green-200 p-4 min-h-screen">
            <PostsDisplay inputLinks={links}/>
        </div>
    )
}