import { Head, Link } from "@inertiajs/react";

export default function Layout({ children }) {
    return (
        <div>
            <Head>
                <meta
                    head-key="description"
                    name="description"
                    content="Your default page description"
                />
            </Head>
            <header>
                <nav className="flex justify-center text-lg font-medium gap-2 bg-emerald-600 py-6 text-white">
                    <Link href="/">Home</Link>
                    <Link href="/posts/create">Create</Link>
                </nav>
            </header>
            {children}
        </div>
    );
}
