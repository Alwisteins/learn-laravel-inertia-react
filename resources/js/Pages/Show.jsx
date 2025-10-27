import { Link, Head, useForm } from "@inertiajs/react";

export default function Show({ post }) {
    const { delete: destroy } = useForm();

    function submit(e) {
        e.preventDefault();
        destroy(`/posts/${post.id}`);
    }

    return (
        <>
            <Head>
                <meta
                    head-key="description"
                    name="description"
                    content="Your SHOW page description"
                />
            </Head>
            <div className="p-4 border-b">
                <div className="text-gray-600 text-sm">
                    <span>Posted On: </span>
                    <span>{new Date(post.created_at).toLocaleString()}</span>
                </div>
                <p className="font-medium text-lg">{post.body}</p>
                <div className="flex justify-end gap-2 mt-4">
                    <form onSubmit={submit}>
                        <button
                            type="submit"
                            className="bg-red-600 text-white py-2 px-4 rounded-md font-medium"
                        >
                            Delete
                        </button>
                    </form>
                    <Link
                        href={`/posts/${post.id}/edit`}
                        className="bg-green-600 text-white py-2 px-4 rounded-md font-medium"
                    >
                        Edit
                    </Link>
                </div>
            </div>
        </>
    );
}
