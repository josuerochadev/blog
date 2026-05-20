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
								transition-all duration-300
								focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2
								active:scale-95
								${isActive
									? "bg-orange text-white dark:bg-orange dark:text-white shadow-cta"
									: "bg-orange/10 text-orange-dark dark:text-orange border border-orange/20 hover:bg-orange hover:text-white dark:hover:bg-orange/20 dark:hover:text-orange hover:shadow-cta hover:scale-105"
								}
							`}
						>
							{label}
							{key !== "all" && (
								<span className={`ml-1.5 text-xs ${isActive ? "text-white/70" : "text-orange-dark/50 dark:text-orange/50"}`}>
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
							bg-gradient-to-br from-lime/20 via-orange/10 to-violet/5
							dark:from-lime/10 dark:via-orange/5 dark:to-violet/10
							backdrop-blur-md border border-lime/30 dark:border-lime/20 shadow-card
							hover:shadow-card-hover hover:scale-[1.01]
							transition-all duration-300 ease-[cubic-bezier(0.83,0,0.17,1)]
							no-underline"
					>
						<div className="flex flex-col gap-2">
							<div className="flex items-center justify-between gap-4">
								<span className={`text-[10px] font-bold uppercase tracking-[0.1em] ${
									post.category === "code"
										? "text-[#7A50CC] dark:text-[#9B78E8]"
										: post.category === "carnets"
										? "text-[#C56200] dark:text-[#FF7A00]"
										: "text-[#7A7E20] dark:text-[#B0B440]"
								}`}>
									{post.category}
								</span>
								<time className="text-xs text-violet/40 dark:text-beige/40 whitespace-nowrap">
									{new Date(post.date).toLocaleDateString("fr-FR", {
										year: "numeric",
										month: "long",
										day: "numeric",
									})}
								</time>
							</div>
							<h2 className="text-lg font-display font-semibold italic leading-snug text-violet dark:text-beige">
								{post.title}
							</h2>
							<p className="text-sm text-violet/70 dark:text-beige/70 leading-relaxed">
								{post.excerpt}
							</p>
						</div>
					</a>
				))}
			</div>
		</>
	);
}
