<script>
	const navBarItems = [
		{ label: "home", location: "#home" },
		{ label: "skills", location: "#skills" },
		{ label: "portfolio", location: "#portfolio" },
		{ label: "testimonials", location: "#testimonials" },
		{ label: "contact", location: "#contact" },
	];

	let menuOpen = $state(false);
	let navigation;
	let menuButton;

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	function closeMenu() {
		menuOpen = false;
	}

	function handleKeydown(event) {
		if (event.key === "Escape" && menuOpen) {
			closeMenu();
			menuButton?.focus();
		}
	}

	function handlePointerDown(event) {
		if (menuOpen && !navigation?.contains(event.target)) {
			closeMenu();
		}
	}

	function handleResize() {
		if (!window.matchMedia("(max-width: 900px)").matches) {
			closeMenu();
		}
	}
</script>

<svelte:window
	onkeydown={handleKeydown}
	onpointerdown={handlePointerDown}
	onresize={handleResize}
/>

<nav
	bind:this={navigation}
	class:open={menuOpen}
	aria-label="Primary navigation"
>
	<button
		bind:this={menuButton}
		class="menu-toggle"
		type="button"
		aria-expanded={menuOpen}
		aria-controls="primary-navigation"
		onclick={toggleMenu}
	>
		<span class="menu-icon" aria-hidden="true">
			{menuOpen ? "×" : "☰"}
		</span>
		<span>{menuOpen ? "Close" : "Menu"}</span>
	</button>

	<ul id="primary-navigation">
		{#each navBarItems as item (item.location)}
			<li>
				<a href={item.location} onclick={closeMenu}>
					{item.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	nav {
		position: fixed;
		top: 20px;
		left: 50%;
		transform: translateX(-50%);
		width: calc(100% - 40px);
		max-width: 1280px;
		z-index: 100;
		font-family: "Work Sans", sans-serif;
	}

	ul {
		display: flex;
		justify-content: space-around;
		align-items: center;
		list-style: none;
		margin: 0;
		padding: 10px 0;
		background: #6b4e5c;
		border-radius: 5px;
	}

	a {
		display: block;
		padding: 5px 12px;
		color: #ead7a3;
		font-size: 1.9rem;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-decoration: none;
		text-transform: capitalize;
		transition: color 0.2s ease;
	}

	a:hover {
		color: #e5a4b3;
		text-decoration: none;
	}

	a:focus-visible,
	.menu-toggle:focus-visible {
		outline: 2px solid #e5a4b3;
		outline-offset: 2px;
	}

	.menu-toggle {
		display: none;
	}

	@media (max-width: 900px) {
		nav {
			top: max(12px, env(safe-area-inset-top));
			right: max(12px, env(safe-area-inset-right));
			left: auto;
			transform: none;
			width: auto;
		}

		.menu-toggle {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 10px;
			min-height: 48px;
			margin: 0;
			padding: 10px 16px;
			border: 1px solid #6b4e5c;
			border-radius: 8px;
			background: #6b4e5c;
			color: #ead7a3;
			font-family: "Work Sans", sans-serif;
			font-size: 1.6rem;
			font-weight: 700;
			cursor: pointer;
			box-shadow: 0 4px 16px #3a2f2f25;
		}

		.menu-toggle:not(:disabled):active {
			background: #6b4e5c;
			color: #e5a4b3;
		}

		.menu-icon {
			width: 24px;
			font-family: Arial, sans-serif;
			font-size: 2.4rem;
			line-height: 1;
			text-align: center;
		}

		ul {
			display: none;
			position: absolute;
			top: calc(100% + 8px);
			right: 0;
			width: min(280px, calc(100vw - 24px));
			max-height: calc(100vh - 84px);
			max-height: calc(100dvh - 84px);
			overflow-y: auto;
			padding: 6px;
			box-sizing: border-box;
			border-radius: 8px;
			box-shadow: 0 8px 24px #3a2f2f35;
		}

		nav.open ul {
			display: flex;
			flex-direction: column;
			align-items: stretch;
			justify-content: flex-start;
		}

		a {
			min-height: 48px;
			display: flex;
			align-items: center;
			padding: 10px 14px;
			box-sizing: border-box;
			font-size: 1.8rem;
			border-radius: 5px;
		}

		li + li {
			border-top: 1px solid #ead7a340;
		}

		a:hover,
		a:focus-visible {
			background: #ffffff12;
		}
	}
</style>
