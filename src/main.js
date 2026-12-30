import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";
import Typed from "typed.js";

const app = mount(App, {
	target: document.getElementById("app"),
});

const typedElement = document.getElementById("typed");
const typedStrings = document.getElementById("typed-strings");

if (typedElement && typedStrings) {
	new Typed(typedElement, {
		stringsElement: "#typed-strings",
		typeSpeed: 30,
		backSpeed: 30,
		loop: true,
		loopCount: Infinity,
		smartBackspace: true,
	});
}

const voiceOfGodElement = document.getElementById("typedVog");
const voiceOfGodStrings = document.getElementById("voice-of-god");

if (voiceOfGodElement && voiceOfGodStrings) {
	new Typed(voiceOfGodElement, {
		stringsElement: "#voice-of-god",
		typeSpeed: 45,
		backSpeed: 0,
		loop: false,
	});
}

export default app;
