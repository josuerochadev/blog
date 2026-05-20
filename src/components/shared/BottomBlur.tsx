export default function BottomBlur() {
	return (
		<div className="pointer-events-none fixed bottom-0 left-0 w-full h-[26vh] z-20 transform-gpu">
			<div
				className="w-full h-full backdrop-blur-2xl bg-[#F5F0E8]/40 dark:bg-[#111111]/40 transform-gpu"
				style={{
					maskImage: "linear-gradient(to top, black, transparent)",
					WebkitMaskImage: "linear-gradient(to top, black, transparent)",
				}}
			/>
		</div>
	);
}
