import { useState } from "react";

interface Post {
	title: string;
	date: string;
	category: "code" | "carnets" | "entre";
	excerpt: string;
	href: string;
}

const CATEGORIES = [
	{ key: "all", label: "Tous" },
	{ key: "code", label: "Code" },
	{ key: "carnets", label: "Carnets" },
	{ key: "entre", label: "Entre" },
] as const;

export default function CategoryFilter({ posts }: { posts: Post[] }) {
	const [active, setActive] = useState<string>("all");

	const filtered = active === "all"
		? posts
		: posts.filter((p) => p.category === active);

	return (
		<>
			{/* Filter pills */}
			<div className="flex flex-wrap gap-2 mb-8">
				{CATEGORIES.map(({ key, label }) => {
					const isActive = active === key;
					return (
						<button
							key={key}
							onClick={() => setActive(key)}
							className={`
								px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider
								transition-all duration-200
								focus:outline-none focus:ring-2 focus:ring-[#6900FF] focus:ring-offset-2
								active:scale-95
								${isActive
									? "bg-[#1A1A1A] text-white dark:bg-[#E8E8E8] dark:text-[#111111]"
									: "bg-transparent text-[#888888] border border-[#DDD6CA] dark:border-[#2A2A2A] hover:text-[#1A1A1A] dark:hover:text-[#E8E8E8] hover:border-[#888888] dark:hover:border-[#777777]"
								}
							`}
						>
							{label}
							{key !== "all" && (
								<span className={`ml-1.5 text-xs ${isActive ? "opacity-60" : "opacity-40"}`}>
									{posts.filter((p) => p.category === key).length}
								</span>
							)}
						</button>
					);
				})}
			</div>

			{/* Filtered cards */}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				{filtered.map((post) => (
					<a
						key={post.href}
						href={post.href}
						className="flex flex-col justify-between gap-4 p-6 rounded-2xl
							bg-white/60 dark:bg-[#1A1A1A]/60
							border border-[#DDD6CA] dark:border-[#2A2A2A]
							shadow-sm hover:shadow-md
							hover:border-[#888888] dark:hover:border-[#4A4A4A]
							transition-all duration-200
							no-underline"
					>
						<div className="flex flex-col gap-2">
							<div className="flex items-center justify-between gap-4">
								<span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#888888]">
									{post.category}
								</span>
								<time className="text-xs text-[#B0B0B0] dark:text-[#4A4A4A] whitespace-nowrap">
									{new Date(post.date).toLocaleDateString("fr-FR", {
										year: "numeric",
										month: "long",
										day: "numeric",
									})}
								</time>
							</div>
							<h2 className="text-lg font-display font-semibold leading-snug text-[#1A1A1A] dark:text-[#E8E8E8]">
								{post.title}
							</h2>
							<p className="text-sm text-[#3D3D3D] dark:text-[#B0B0B0] leading-relaxed">
								{post.excerpt}
							</p>
						</div>
					</a>
				))}
			</div>
		</>
	);
}
