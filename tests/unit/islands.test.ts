import { describe, expect, it } from "bun:test";
import { render } from "svelte/server";
import Cat from "../../src/components/Cat.svelte";
import CommandPalette from "../../src/components/CommandPalette.svelte";

// Server renders: what visitors get before (or without) JavaScript.

describe("Cat", () => {
	const { body } = render(Cat);

	it("is a labelled button that starts napping", () => {
		expect(body).toContain('aria-label="Pet the cat"');
		expect(body).toContain("napping");
		expect(body).toContain('aria-live="polite"');
	});
});

describe("CommandPalette", () => {
	const { body } = render(CommandPalette, {
		props: { items: [{ id: "p", title: "Hello", group: "writing", url: "/blog/hello/" }], email: "x@example.com" },
	});

	it("renders its trigger visible, so the icon is painted on load and doesn't flicker before hydration", () => {
		const button = body.match(/<button[^>]*>/)?.[0] ?? "";
		expect(button).toContain('class="tray-btn search');
		expect(button).not.toContain("hidden");
		expect(button).not.toContain("data-hydrated");
	});

	it("renders a closed dialog with a combobox", () => {
		expect(body).toContain("<dialog");
		expect(body).not.toMatch(/<dialog[^>]*\sopen/);
		expect(body).toContain('role="combobox"');
	});
});
