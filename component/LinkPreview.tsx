import { NewLink } from "@/types";


export default function LinkPreview({ link } : { link: NewLink }) {

    return (
        <div className="bg-emerald-600 rounded-xl p-4 m-2 w-120">
            <h4 className="font-bold text-2xl mb-108">Youre Shortened URL</h4>
            <a className="bg-amber-50 w-100 rounded " href={link.url} target="_blank" rel="noopener noreferrer">{link.newLink}</a>
            <p></p>
        </div>


    )
}