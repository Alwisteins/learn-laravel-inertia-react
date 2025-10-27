import { Head, Link, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function Home({ posts }) {
    const { flash } = usePage().props;
    const { component } = usePage();
    const [flashMsg, setFlashMsg] = useState(flash.message);
    const [flashMsgSuccess, setFlashMsgSuccess] = useState(flash.success);

    setTimeout(() => {
        setFlashMsg(null);
        setFlashMsgSuccess(null);
    }, 2000);

    return (
        <div>
            <Head title={component} />
            <h1 className="title">Halaman Home</h1>
            {flashMsg && (
                <div className="flex justify-end pr-6">
                    <div className="w-fit bg-stone-100 rounded-lg py-2 px-6 border-2 border-stone-400">
                        <span>{flashMsg}</span>
                    </div>
                </div>
            )}

            {flashMsgSuccess && (
                <div className="flex justify-end pr-6">
                    <div className="w-fit bg-green-500 text-white rounded-lg py-2 px-6 border-2 border-green-800">
                        <span>{flashMsgSuccess}</span>
                    </div>
                </div>
            )}

            {posts.data.map((post, idx) => (
                <div key={idx} className="p-4 border-b">
                    <div className="text-gray-600 text-sm">
                        <span>Posted On: </span>
                        <span>
                            {new Date(post.created_at).toLocaleString()}
                        </span>
                    </div>
                    <p className="font-medium">{post.body}</p>
                    <Link
                        href={`/posts/${post.id}`}
                        className="text-blue-400 text-sm"
                    >
                        Read More ...
                    </Link>
                </div>
            ))}
            <div className="flex justify-center my-4">
                {posts.links.map((link, idx) =>
                    link.url ? (
                        <Link
                            className={`p-1 mx-2 ${
                                link.active ? "text-blue-500 font-semibold" : ""
                            }`}
                            key={idx}
                            href={link.url ?? "#"}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ) : (
                        <span
                            className="p-1 mx-2 text-gray-300"
                            key={idx}
                            href={link.url ?? "#"}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    )
                )}
            </div>
        </div>
    );
}
