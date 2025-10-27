import { useForm } from "@inertiajs/react";

export default function Edit({ post }) {
    const { data, setData, put, errors } = useForm({
        body: post.body,
    });

    function submit(e) {
        e.preventDefault();
        put(`/posts/${post.id}`);
    }

    return (
        <div>
            <h1 className="title">Edit your post</h1>

            <div className="w-1/2 mx-auto">
                <form onSubmit={submit}>
                    <textarea
                        name="body"
                        value={data.body}
                        onChange={(e) => setData("body", e.target.value)}
                        rows={10}
                        className={`w-full mt-3 border-2 ${
                            errors.body ? "border-red-600" : "border-gray-600"
                        } rounded-md`}
                    ></textarea>
                    {errors.body && (
                        <span className="text-red-500">{errors.body}</span>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white font-medium mt-3 rounded-md py-2"
                    >
                        Update
                    </button>
                </form>
            </div>
        </div>
    );
}
