(() => {
	"use strict";

	// PROJECT CONTENT: Each entry below controls one Polaroid.
	// Change title/date/category/description/role/tools for text, image for its photo, and videos[].url for its clip.
	// Empty role/tools fields show placeholders in the project popup.
	// Image paths should point to files inside images/. Keep the two Skatenacht aftermovies separate.
	const projects = [
		{
			title: "Die Alte Leier",
			date: "Januar 2026",
			category: "Kurzfilm",
			image: "images/DieAlteLeier0.jpg",
			description: "So heißt mein Abschlussfilm als Mediengestalter. Es geht um einen immer wieder aufkochenden Streit in einer Beziehung und ist mein erster Solo-Kurzfilm. Mein erster Kurzfilm, Wahnsinn. Er hält nicht nur als mein Abschlussfilm her, sondern hat sich während der Dreharbeiten auch wirklich zum kleinen Herzensprojekt entwickelt. Bei diesem Film ist es wichtig zu erwähnen, dass ich durch die Prüfungsauflagen nur 24 Arbeitszeitstunden zur Verfügung hatte. Die vergingen wie im Flug! Ich bin sehr stolz auf das Ergebnis und freue mich, dass ich die Möglichkeit hatte, diesen Film zu realisieren. Ich hoffe, dass er euch gefällt! Musik: Lohrge!",
			role: "Drehbuch, Regie, Kamera, Schnitt, Ton",
			tools: "Sony ZvE10, Adobe Premiere Pro, Davinci Resolve",
			videos: [{ label: "Die Alte Leier ansehen", url: "https://drive.google.com/file/d/1wc9IwZt5WFN5PhTPXfICWKMQncMKfk1C/preview" }]
		},
		{
			title: "Frachter - Umarella",
			date: "April 2026",
			category: "Musikvideo",
			image: "images/FrachterUmarella.jpg",
			description: "Ein weiteres Musikvideo für die Band Frachter zu ihrem Song: Umarella. Vom 2025 ersschienen Album \"Es wird gleich besser\".",
			role: "Drehbuch, Regie, Kamera, Schnitt, Effekte",
			tools: "Sony ZvE10, Davinci Resolve",
			videos: [{ label: "Umarella ansehen", url: "https://www.youtube.com/embed/IpWZhhC5AE8?list=RDIpWZhhC5AE8" }]
		},
		{
			title: "Frachter -Keine Szene machen",
			date: "September 2025",
			category: "Musikvideo",
			image: "images/keineszene.jpg",
			description: "\"Keine Szene machen\" ist ein Musikvideo für die Band Frachter. Entstanden während wir zusammen auf Tour waren.",
			role: "Kamera, Schnitt, Effekte",
			tools: "Sony ZvE10, Davinci Resolve",
			videos: [{ label: "Musikvideo ansehen", url: "https://www.youtube-nocookie.com/embed/-zhSicXDWO4?rel=0" }]
		},
		{
			title: "Moonlighter",
			date: "Januar 2025",
			category: "Kurzfilm",
			image: "images/Moonlighter_FrozenLasanga_20250.jpg",
			description: "\"Moonlighter\" war eine Einreichung für den 99 Seconds Films Award. Gewonnen haben wir zwar nichts, aber es war dennoch eine super Erfahrung.",
			role: "Kamera, Schnitt",
			tools: "Sony ZvE10, Davinci Resolve",
			videos: [{ label: "Moonlighter ansehen", url: "https://drive.google.com/file/d/1CfmYXNRzDZLFUzs3hc9oK2tBAZ4GpsHv/preview" }]
		},
		{
			title: "Brettern mit Brettern",
			date: "Sommer 2024",
			category: "Dokumentation",
			image: "images/SKATE.jpg",
			description: "Im Sommer 2024 begleitete ich die Mitglieder des Brettern e.V. bei der Vorbereitung auf die diesjährige Skatenacht und drehte so meine 2. Dokumentation nach der großen Runde (2023).",
			role: "Kamera, Schnitt, Ton, Effekte, Regie",
			tools: "Sony ZvE10, Davinci Resolve, Zoom H8, Adobe Audition",
			videos: [{ label: "Dokumentation ansehen", url: "https://drive.google.com/file/d/1tdFUwC5JRtiHK64f4Y_nSYWEAPAELB0v/preview" }]
		},
		{
			title: "Skatenacht 2024",
			date: "Sommer 2024",
			category: "Aftermovie",
			image: "images/Skatenacht1.JPG",
			description: "Der \"Brettern e.V.\" ist ein Weimarer Skateverein. Einmal jährlich veranstalten sie die \"Skatenacht\" – ein Tag voller Skateaktion auf dem Theaterplatz unter Aufsicht von Goethe und Schiller.",
			role: "Kamera, Schnitt, Ton, Effekte, Regie",
			tools: "Sony ZvE10, Premiere pro",
			videos: [{ label: "Aftermovie ansehen", url: "https://www.youtube-nocookie.com/embed/7DUhpMvTW_Y?rel=0" }]
		},
		
		{
			title: "Skatenacht 2025",
			date: "Sommer 2025",
			category: "Aftermovie",
			image: "images/Skatenacht2.JPG",
			description: "Der \"Brettern e.V.\" ist ein Weimarer Skateverein. Einmal jährlich veranstalten sie die \"Skatenacht\" – ein Tag voller Skateaktion auf dem Theaterplatz unter Aufsicht von Goethe und Schiller.",
			role: "Kamera, Schnitt, Ton, Effekte, Regie",
			tools: "Sony ZvE10, Premiere pro",
			videos: [{ label: "Aftermovie ansehen", url: "https://www.youtube-nocookie.com/embed/pETrNhcFLJ0?rel=0" }]
		},
		{
			title: "Ok Nein — Atmen unter Wasser",
			date: "November 2024",
			category: "Musikvideo",
			image: "images/Atmenunterwasser.JPG",
			description: "Ein Musikvideo für die Band Ok Nein zu ihrem Song: Atmen unter Wasser.",
			role: "Kamera, Schnitt, Ton, Effekte, Regie",
			tools: "Sony ZvE10, Davinci Resolve",
			videos: [{ label: "Musikvideo ansehen", url: "https://drive.google.com/file/d/1QvnzxmEgm-I405XJns4sywzaI6PKeDRV/preview" }]
		},
		{
			title: "Die Große Runde",
			date: "September 2023",
			category: "Dokumentation",
			image: "images/DieGroßeRunde.jpg",
			description: "Im Herbst 2023 war ich mit Freunden von mir, der Band Frachter, auf Tour. Daraus entstand eine Dokumentation über die Band, Musik, Subkultur, Freundschaft und und und.",
			role: "Kamera, Schnitt, Ton, Effekte, Regie",
			tools: "Sony ZvE10, Premiere pro",
			videos: [{ label: "Die Große Runde ansehen", url: "https://drive.google.com/file/d/1rcjTKtrs-evdROeb95HCEkV1h7M6IgWT/preview" }]
		},
	];

	const lowResolutionImageByFilename = new Map([
		["Family-14(1).jpg", "Family-14(1).jpg"],
		["Kopie von wienerneustadt-32.jpg", "Kopie von wienerneustadt-32.jpg"],
		["Kopie von LessonerHannover-03.jpg", "Kopie von LessonerHannover-03.jpg"],
		["Komische Vögel im Grunewald-05.jpg", "Komische Vögel im Grunewald-05.jpg"],
		["bw-3.jpg", "bw-3.jpg"],
		["bw-1.jpg", "bw-1.jpg"],
		["bw-2.jpg", "bw-2.jpg"],
		["Kopie von Bndfotosfrachter-19.jpg", "Kopie von Bndfotosfrachter-19.jpg"],
		["Kopie von Fürth-02.jpg", "Kopie von Fürth-02.jpg"],
		["lessonerchemnitz-06-2.jpg", "lessonerchemnitz-06-2.jpg"],
		["frachter.jpg", "frachter.jpg"],
		["Zimestal-2.jpg", "Zimestal-2.jpg"],
		["DieAlteLeier0.jpg", "DieAlteLeier0.jpg"],
		["FrachterUmarella.jpg", "FrachterUmarella.jpg"],
		["keineszene.jpg", "keineszene.jpg"],
		["Moonlighter_FrozenLasanga_20250.jpg", "Moonlighter_FrozenLasanga_20250.jpg"],
		["SKATE.jpg", "SKATE.jpg"],
		["Skatenacht1.JPG", "Skatenacht1.jpg"],
		["Skatenacht2.JPG", "Skatenacht2.jpg"],
		["Atmenunterwasser.JPG", "Atmenunterwasser.jpg"],
		["DieGroßeRunde.jpg", "DieGroßeRunde.jpg"]
	]);

	function configurePreviewImage(image, fullResolutionPath = image.dataset.fullSrc || image.getAttribute("src")) {
		if (!fullResolutionPath) return;
		const filename = fullResolutionPath.slice(fullResolutionPath.lastIndexOf("/") + 1);
		const lowResolutionFilename = lowResolutionImageByFilename.get(filename);
		image.dataset.fullSrc = fullResolutionPath;
		image.src = lowResolutionFilename
			? `images/lowres/${lowResolutionFilename}`
			: fullResolutionPath;
	}

	const layoutStorageKey = "filmbert-polaroid-layout-v1";
	const drawingStorageKey = "filmbert-drawings-v1";
	const drawingPathPattern = /^M -?(?:\d+(?:\.\d+)?|\.\d+) -?(?:\d+(?:\.\d+)?|\.\d+)(?: L -?(?:\d+(?:\.\d+)?|\.\d+) -?(?:\d+(?:\.\d+)?|\.\d+))*$/;
	const savedLayout = loadSavedLayout();

	function loadSavedLayout() {
		let serialized;
		try {
			serialized = window.localStorage.getItem(layoutStorageKey);
		} catch (error) {
			if (!(error instanceof DOMException)) throw error;
			console.error("Could not read the saved Polaroid layout from this browser.", error);
			return {};
		}
		if (!serialized) return {};

		let layout;
		try {
			layout = JSON.parse(serialized);
		} catch (error) {
			if (!(error instanceof SyntaxError)) throw error;
			console.error("The saved Polaroid layout is invalid and will be reset.", error);
			return {};
		}
		if (!layout || typeof layout !== "object" || Array.isArray(layout)) {
			console.error("The saved Polaroid layout has an invalid format and will be reset.");
			return {};
		}
		return layout;
	}

	function writeSavedLayout() {
		try {
			window.localStorage.setItem(layoutStorageKey, JSON.stringify(savedLayout));
			return true;
		} catch (error) {
			if (!(error instanceof DOMException)) throw error;
			console.error("Could not save the Polaroid layout in this browser.", error);
			return false;
		}
	}

	function loadSavedDrawings() {
		let serialized;
		try {
			serialized = window.localStorage.getItem(drawingStorageKey);
		} catch (error) {
			if (!(error instanceof DOMException)) throw error;
			console.error("Could not read saved drawings from this browser.", error);
			return [];
		}
		if (!serialized) return [];

		let strokes;
		try {
			strokes = JSON.parse(serialized);
		} catch (error) {
			if (!(error instanceof SyntaxError)) throw error;
			console.error("Saved drawings are invalid and will be ignored.", error);
			return [];
		}
		if (!Array.isArray(strokes)) {
			console.error("Saved drawings have an invalid format and will be ignored.");
			return [];
		}
		const validStrokes = strokes.filter(stroke => typeof stroke === "string" && stroke.length <= 500000 && drawingPathPattern.test(stroke));
		if (validStrokes.length !== strokes.length) console.error("Some invalid saved drawings were ignored.");
		return validStrokes;
	}

	function saveDrawings() {
		const strokes = Array.from(drawingCanvas.querySelectorAll(".site-doodle"), path => path.getAttribute("d"));
		try {
			if (strokes.length) window.localStorage.setItem(drawingStorageKey, JSON.stringify(strokes));
			else window.localStorage.removeItem(drawingStorageKey);
			return true;
		} catch (error) {
			if (!(error instanceof DOMException)) throw error;
			console.error("Could not save drawings in this browser.", error);
			return false;
		}
	}

	function getSavedLayoutItem(key) {
		const item = savedLayout[key];
		if (item === undefined) return null;
		if (item && typeof item === "object" && !Array.isArray(item)) return item;
		console.error(`Ignoring invalid saved layout for "${key}".`);
		delete savedLayout[key];
		return null;
	}

	function updateSavedLayoutItem(key, values) {
		savedLayout[key] = { ...(getSavedLayoutItem(key) || {}), ...values };
	}

	function applySavedDragPosition(element, item) {
		if (!item || !Number.isFinite(item.dragX) || !Number.isFinite(item.dragY)) return false;
		element.dataset.dragX = item.dragX;
		element.dataset.dragY = item.dragY;
		element.style.setProperty("--drag-x", `${item.dragX}px`);
		element.style.setProperty("--drag-y", `${item.dragY}px`);
		return true;
	}

	function saveDragPosition(element, key) {
		updateSavedLayoutItem(key, {
			dragX: Number(element.dataset.dragX || 0),
			dragY: Number(element.dataset.dragY || 0)
		});
		writeSavedLayout();
	}

	function resetPolaroidLayout() {
		if (!clearDrawings()) {
			window.alert("Drawings could not be removed from browser storage. They may reappear after reloading.");
			return;
		}
		Object.keys(savedLayout).forEach(key => {
			if (!key.startsWith("project:") && !key.startsWith("room:")) return;
			const item = getSavedLayoutItem(key);
			if (!item) return;
			item.dragX = 0;
			item.dragY = 0;
		});
		updateSavedLayoutItem("intro-bio-polaroid", { dragX: 0, dragY: 0 });
		if (!writeSavedLayout()) {
			window.alert("The saved layout could not be reset. Check your browser storage settings and try again.");
			return;
		}
		window.location.reload();
	}

	const wall = document.getElementById("polaroid-wall");
	const roomWall = document.querySelector(".room-wall");
	const drawingCanvas = document.getElementById("drawing-canvas");
	const drawingTool = document.getElementById("drawing-tool");
	const resetPolaroidsButtons = Array.from(document.querySelectorAll(".reset-layout-button"));
	document.querySelectorAll(".room-photo img, .intro-bio-polaroid img, .about-polaroid img")
		.forEach(image => configurePreviewImage(image));
	const photoViewer = document.getElementById("photo-viewer");
	const photoViewerImage = document.getElementById("photo-viewer-image");
	const photoViewerClose = photoViewer.querySelector(".photo-viewer-close");
	const stringSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	stringSvg.classList.add("wool-string");
	stringSvg.setAttribute("aria-hidden", "true");
	stringSvg.setAttribute("role", "presentation");
	stringSvg.setAttribute("focusable", "false");
	stringSvg.setAttribute("preserveAspectRatio", "none");
	const stringPaths = ["wool-shadow", "wool-core", "wool-twist", "wool-fiber"].map(className => {
		const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
		path.classList.add(className);
		stringSvg.append(path);
		return path;
	});
	wall.append(stringSvg);
	const dialog = document.getElementById("project-dialog");
	const closeButton = dialog.querySelector(".dialog-close");
	const frame = document.getElementById("video-frame");
	let activeDrag = null;
	let drawingMode = false;
	let activeStroke = null;
	let suppressNextContextMenu = false;
	const revealObserver = "IntersectionObserver" in window
		? new IntersectionObserver(entries => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					revealObserver.unobserve(entry.target);
					drawWoolString();
				}
			});
		}, { rootMargin: "0px 0px -8% 0px" })
		: null;

	function drawWoolString() {
		const cards = Array.from(wall.querySelectorAll(".polaroid"));
		if (cards.length < 2) return;

		const wallBounds = wall.getBoundingClientRect();
		const width = wall.clientWidth;
		const height = wall.scrollHeight;
		stringSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
		stringSvg.setAttribute("width", width);
		stringSvg.setAttribute("height", height);

		const pins = cards.map(card => {
			const bounds = card.getBoundingClientRect();
			return {
				x: bounds.left + bounds.width / 2 - wallBounds.left,
				y: bounds.top - wallBounds.top - 2
			};
		});
		let pathData = `M ${pins[0].x} ${pins[0].y}`;
		for (let index = 1; index < pins.length; index++) {
			const previous = pins[index - 1];
			const current = pins[index];
			const middleX = (previous.x + current.x) / 2;
			const sag = Math.min(110, Math.max(38, (current.y - previous.y) * .22));
			pathData += ` C ${middleX} ${previous.y + sag}, ${middleX} ${current.y + sag}, ${current.x} ${current.y}`;
		}
		stringPaths.forEach(path => path.setAttribute("d", pathData));
	}

	function updateDrawingCanvasSize() {
		const width = document.documentElement.clientWidth;
		const footer = document.querySelector(".site-footer");
		const height = Math.max(window.innerHeight, Math.ceil(footer.getBoundingClientRect().bottom + window.scrollY));
		drawingCanvas.setAttribute("viewBox", `0 0 ${width} ${height}`);
		drawingCanvas.setAttribute("width", width);
		drawingCanvas.setAttribute("height", height);
		drawingCanvas.style.width = `${width}px`;
		drawingCanvas.style.height = `${height}px`;
	}

	function clearDrawings() {
		drawingCanvas.replaceChildren();
		activeStroke = null;
		resetPolaroidsButtons.forEach(button => button.classList.remove("needs-cleanup"));
		try {
			window.localStorage.removeItem(drawingStorageKey);
			return true;
		} catch (error) {
			if (!(error instanceof DOMException)) throw error;
			console.error("Could not remove saved drawings from this browser.", error);
			return false;
		}
	}

	function restoreSavedDrawings() {
		const strokes = loadSavedDrawings();
		strokes.forEach(stroke => {
			const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
			path.classList.add("site-doodle");
			path.setAttribute("d", stroke);
			drawingCanvas.append(path);
		});
		if (strokes.length) resetPolaroidsButtons.forEach(button => button.classList.add("needs-cleanup"));
	}

	function setDrawingMode(active) {
		drawingMode = active;
		if (!active && activeStroke) {
			activeStroke = null;
			saveDrawings();
		}
		updateBioDrawingPreview();
		drawingTool.setAttribute("aria-pressed", String(drawingMode));
		drawingTool.setAttribute("aria-label", drawingMode ? "Zeichenstift deaktivieren" : "Zeichenstift aktivieren");
		document.body.classList.toggle("drawing-mode", drawingMode);
	}

	function updateBioDrawingPreview() {
		const previewPolaroids = [introBioPolaroid, aboutPolaroid];
		let showingContract = false;
		previewPolaroids.forEach(polaroid => {
			const image = polaroid.querySelector("img");
			const isHovering = drawingMode && polaroid.matches(":hover");
			if (image.getAttribute("src") !== (isHovering ? "images/Arbeitsvertrag.png" : polaroid.dataset.originalImage)) {
				image.src = isHovering ? "images/Arbeitsvertrag.png" : polaroid.dataset.originalImage;
			}
			if (isHovering) showingContract = true;
		});
		document.body.classList.toggle("drawing-over-contract", showingContract);
	}

	function isDrawingControl(target) {
		return target instanceof Element && Boolean(target.closest(".drawing-tool, .reset-layout-button"));
	}

	function beginDrawing(event) {
		if (!drawingMode) return;
		if (event.button === 2) {
			event.preventDefault();
			event.stopImmediatePropagation();
			suppressNextContextMenu = true;
			window.setTimeout(() => { suppressNextContextMenu = false; }, 500);
			setDrawingMode(false);
			return;
		}
		if (isDrawingControl(event.target)) return;
		event.preventDefault();
		event.stopImmediatePropagation();
		if (!event.isPrimary || event.button !== 0) return;

		const x = event.pageX;
		const y = event.pageY;
		const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
		path.classList.add("site-doodle");
		path.setAttribute("d", `M ${x} ${y}`);
		drawingCanvas.append(path);
		activeStroke = { path, pointerId: event.pointerId, x, y };
		resetPolaroidsButtons.forEach(button => button.classList.add("needs-cleanup"));
	}

	function continueDrawing(event) {
		if (!activeStroke || activeStroke.pointerId !== event.pointerId) return;
		event.preventDefault();
		event.stopImmediatePropagation();

		const x = event.pageX;
		const y = event.pageY;
		if (Math.hypot(x - activeStroke.x, y - activeStroke.y) < 2) return;
		activeStroke.path.setAttribute("d", `${activeStroke.path.getAttribute("d")} L ${x} ${y}`);
		activeStroke.x = x;
		activeStroke.y = y;
	}

	function finishDrawing(event) {
		if (!activeStroke || activeStroke.pointerId !== event.pointerId) return;
		event.preventDefault();
		event.stopImmediatePropagation();
		activeStroke = null;
		saveDrawings();
	}

	function blockPageInteraction(event) {
		if (!drawingMode || isDrawingControl(event.target)) return;
		event.preventDefault();
		event.stopImmediatePropagation();
	}

	function blockContextMenu(event) {
		if (!drawingMode && !suppressNextContextMenu) return;
		event.preventDefault();
		event.stopImmediatePropagation();
		suppressNextContextMenu = false;
	}

	function trapDrawingModeTab(event) {
		if (!drawingMode || event.key !== "Tab") return;
		const controls = [drawingTool, ...resetPolaroidsButtons];
		const currentIndex = controls.indexOf(document.activeElement);
		const nextIndex = currentIndex === -1
			? 0
			: (currentIndex + (event.shiftKey ? controls.length - 1 : 1)) % controls.length;
		event.preventDefault();
		controls[nextIndex].focus();
	}

	function makeMovable(element, boundsElement, layoutKey, onMove) {
		element.addEventListener("pointerdown", event => {
			if (activeDrag || !event.isPrimary || event.button !== 0) return;

			activeDrag = {
				element,
				boundsElement,
				layoutKey,
				onMove,
				pointerId: event.pointerId,
				startX: event.clientX,
				startY: event.clientY,
				startBounds: element.getBoundingClientRect(),
				startDragX: Number(element.dataset.dragX || 0),
				startDragY: Number(element.dataset.dragY || 0),
				moved: false
			};
			element.setPointerCapture(event.pointerId);
		});

		element.addEventListener("click", event => {
			if (performance.now() >= Number(element.dataset.suppressClickUntil || 0)) return;
			event.preventDefault();
			event.stopImmediatePropagation();
		}, true);
	}

	window.addEventListener("pointermove", event => {
		if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;

		const drag = activeDrag;
		const deltaX = event.clientX - drag.startX;
		const deltaY = event.clientY - drag.startY;
		if (!drag.moved && Math.hypot(deltaX, deltaY) < 6) return;

		drag.moved = true;
		drag.element.classList.add("is-dragging");
		const wallBounds = drag.boundsElement.getBoundingClientRect();
		const cardBounds = drag.startBounds;
		const moveX = Math.max(wallBounds.left + 8 - cardBounds.left, Math.min(wallBounds.right - 8 - cardBounds.right, deltaX));
		const moveY = Math.max(wallBounds.top + 8 - cardBounds.top, Math.min(wallBounds.bottom - 8 - cardBounds.bottom, deltaY));
		const dragX = drag.startDragX + moveX;
		const dragY = drag.startDragY + moveY;

		drag.element.dataset.dragX = dragX;
		drag.element.dataset.dragY = dragY;
		drag.element.style.setProperty("--drag-x", `${dragX}px`);
		drag.element.style.setProperty("--drag-y", `${dragY}px`);
		if (drag.onMove) drag.onMove();
	}, { passive: true });

	function finishActiveDrag(event) {
		if (!activeDrag || activeDrag.pointerId !== event.pointerId) return;
		const drag = activeDrag;
		if (drag.moved) {
			drag.element.dataset.suppressClickUntil = performance.now() + 400;
			drag.element.classList.remove("is-dragging");
			saveDragPosition(drag.element, drag.layoutKey);
		}
		if (drag.element.hasPointerCapture(event.pointerId)) drag.element.releasePointerCapture(event.pointerId);
		activeDrag = null;
		if (drag.onMove) drag.onMove();
	}

	window.addEventListener("pointerup", finishActiveDrag);
	window.addEventListener("pointercancel", finishActiveDrag);

	function updatePortraitFrameState() {
		const frameBounds = portraitFrame.getBoundingClientRect();
		const photoBounds = introBioPolaroid.getBoundingClientRect();
		const photoCenterX = photoBounds.left + photoBounds.width / 2;
		const photoCenterY = photoBounds.top + photoBounds.height / 2;
		const isInFrame = photoCenterX >= frameBounds.left && photoCenterX <= frameBounds.right
			&& photoCenterY >= frameBounds.top && photoCenterY <= frameBounds.bottom;
		document.body.classList.toggle("portrait-in-frame", isInFrame);
		portraitFrame.classList.toggle("is-filled", isInFrame);
	}

	function getRoomPhotoLayoutKey(photo) {
		const roomPhotoClass = Array.from(photo.classList).find(className => className.startsWith("room-photo--"));
		if (!roomPhotoClass) throw new Error("A background Polaroid is missing its stable room-photo class.");
		return `room:${roomPhotoClass}`;
	}

	function saveRoomPhotoLayout(photo) {
		const left = photo.style.left === "auto" ? null : Number.parseFloat(photo.style.left);
		const right = photo.style.right === "auto" ? null : Number.parseFloat(photo.style.right);
		updateSavedLayoutItem(getRoomPhotoLayoutKey(photo), {
			top: Number.parseFloat(photo.style.top),
			left,
			right,
			tilt: Number.parseFloat(photo.style.getPropertyValue("--room-tilt")),
			size: Number.parseFloat(photo.style.getPropertyValue("--room-size")),
			hidden: photo.hidden,
			dragX: Number(photo.dataset.dragX || 0),
			dragY: Number(photo.dataset.dragY || 0)
		});
	}

	function restoreRoomPhotoLayout(photos) {
		const layouts = photos.map(photo => ({
			photo,
			item: getSavedLayoutItem(getRoomPhotoLayoutKey(photo))
		}));
		if (layouts.every(layout => !layout.item)) return false;

		const isValidLayout = item => item
			&& Number.isFinite(item.top)
			&& ((Number.isFinite(item.left) && item.right === null) || (item.left === null && Number.isFinite(item.right)))
			&& Number.isFinite(item.tilt)
			&& Number.isFinite(item.size)
			&& typeof item.hidden === "boolean"
			&& Number.isFinite(item.dragX)
			&& Number.isFinite(item.dragY);
		if (!layouts.every(layout => isValidLayout(layout.item))) {
			console.warn("The saved background Polaroid layout is incomplete; regenerating it.");
			return false;
		}

		layouts.forEach(({ photo, item }) => {
			photo.style.top = `${item.top}%`;
			photo.style.left = item.left === null ? "auto" : `${item.left}%`;
			photo.style.right = item.right === null ? "auto" : `${item.right}%`;
			photo.style.setProperty("--room-tilt", `${item.tilt}deg`);
			photo.style.setProperty("--room-size", `${item.size}px`);
			photo.hidden = item.hidden;
			applySavedDragPosition(photo, item);
		});
		return true;
	}

	function randomizeRoomPhotos() {
		const photos = Array.from(roomWall.querySelectorAll(".room-photo"));
		if (restoreRoomPhotoLayout(photos)) return;
		const wallBounds = roomWall.getBoundingClientRect();
		const frontItems = [
			...document.querySelectorAll(".section-heading"),
			...wall.querySelectorAll(".polaroid")
		].map(item => item.getBoundingClientRect());
		const placedItems = [];
		const mobile = window.matchMedia("(max-width: 700px)").matches;

		function overlaps(first, second, padding) {
			return first.left < second.right + padding
				&& first.right > second.left - padding
				&& first.top < second.bottom + padding
				&& first.bottom > second.top - padding;
		}

		photos.forEach(photo => {
			let finalBounds = null;

			for (let attempt = 0; attempt < 400; attempt++) {
				const onLeft = Math.random() < .5;
				const inset = mobile ? Math.random() * .8 : Math.random() * 5 + .5;
				photo.style.top = `${5 + Math.random() * 88}%`;
				photo.style.left = onLeft ? `${inset}%` : "auto";
				photo.style.right = onLeft ? "auto" : `${inset}%`;
				photo.style.setProperty("--room-tilt", `${(Math.random() * 22 - 11).toFixed(1)}deg`);
				photo.style.setProperty("--room-size", `${(175 + Math.random() * 55).toFixed(0)}px`);

				const bounds = photo.getBoundingClientRect();
				const inWall = bounds.top >= wallBounds.top + 8 && bounds.bottom <= wallBounds.bottom - 8;
				const clearOfFront = frontItems.every(item => !overlaps(bounds, item, mobile ? 2 : 18));
				const clearOfPhotos = placedItems.every(item => !overlaps(bounds, item, mobile ? 3 : 16));

				if (inWall && clearOfFront && clearOfPhotos) {
					finalBounds = bounds;
					break;
				}
			}

			if (!finalBounds) {
				photo.hidden = true;
			} else {
				photo.hidden = false;
				placedItems.push(finalBounds);
			}
		});
		photos.forEach(saveRoomPhotoLayout);
		writeSavedLayout();
	}

	function openProject(project) {
		document.getElementById("dialog-date").textContent = project.date;
		document.getElementById("dialog-title").textContent = project.title;
		document.getElementById("dialog-category").textContent = project.category;
		document.getElementById("dialog-description").textContent = project.description;
		setProjectDetail("dialog-role", project.role, "SUPERHERO SUNSHINE STAR");
		setProjectDetail("dialog-tools", project.tools, "STICKS AND STONES");
		frame.replaceChildren();
		frame.hidden = true;

		const video = project.videos[0];
		if (video) {
			const iframe = document.createElement("iframe");
			const videoUrl = new URL(video.url);
			videoUrl.searchParams.set("autoplay", "1");
			iframe.src = videoUrl.href;
			iframe.title = video.label;
			iframe.allow = "autoplay; picture-in-picture";
			iframe.allowFullscreen = true;
			frame.replaceChildren(iframe);
			frame.hidden = false;
		}

		dialog.showModal();
		closeButton.focus();
	}

	function setProjectDetail(id, value, placeholder) {
		const element = document.getElementById(id);
		const content = typeof value === "string" ? value.trim() : "";
		element.textContent = content || placeholder;
		element.classList.toggle("is-placeholder", !content);
	}

	function renderProjects() {
		const fragment = document.createDocumentFragment();
		let hasNewProjectDefaults = false;
		projects.forEach(project => {
			const card = document.createElement("button");
			card.className = "polaroid";
			card.type = "button";
			card.setAttribute("aria-label", `${project.title}, ${project.category}. Anklicken zum Öffnen, ziehen zum Verschieben`);
			card.title = "Anklicken zum Öffnen · Klicken und ziehen zum Verschieben";
			const layoutKey = `project:${project.title}`;
			const savedPosition = getSavedLayoutItem(layoutKey);
			const tilt = savedPosition && Number.isFinite(savedPosition.tilt)
				? savedPosition.tilt
				: Number((Math.random() * 5 - 2.5).toFixed(2));
			const shift = savedPosition && Number.isFinite(savedPosition.shift)
				? savedPosition.shift
				: Number((Math.random() * 18 - 9).toFixed(1));
			card.style.setProperty("--tilt", `${tilt}deg`);
			card.style.setProperty("--shift", `${shift}px`);
			applySavedDragPosition(card, savedPosition);
			if (!savedPosition || !Number.isFinite(savedPosition.tilt) || !Number.isFinite(savedPosition.shift)) {
				updateSavedLayoutItem(layoutKey, { tilt, shift, dragX: 0, dragY: 0 });
				hasNewProjectDefaults = true;
			}

			const imageWrap = document.createElement("span");
			imageWrap.className = "polaroid-image";
			const image = document.createElement("img");
			configurePreviewImage(image, project.image);
			image.alt = "";
			image.loading = "lazy";
			image.draggable = false;
			imageWrap.append(image);

			const pin = document.createElement("span");
			pin.className = "hanging-pin";
			pin.setAttribute("aria-hidden", "true");

			const caption = document.createElement("span");
			caption.className = "polaroid-caption";
			const title = document.createElement("span");
			title.className = "polaroid-title";
			title.textContent = project.title;
			const category = document.createElement("span");
			category.className = "polaroid-category";
			category.textContent = project.category;
			caption.append(title, category);
			card.append(pin, imageWrap, caption);
			makeMovable(card, wall, layoutKey, drawWoolString);
			card.addEventListener("pointerenter", drawWoolString);
			card.addEventListener("pointerleave", drawWoolString);
			card.addEventListener("click", () => openProject(project));
			if (revealObserver) revealObserver.observe(card);
			else card.classList.add("is-visible");
			fragment.append(card);
		});
		wall.append(fragment);
		if (hasNewProjectDefaults) writeSavedLayout();
		drawWoolString();
	}

	closeButton.addEventListener("click", () => dialog.close());
	dialog.addEventListener("click", event => {
		if (event.target === dialog) dialog.close();
	});
	function setFilmbertText(element, text) {
		const parts = text.split(/(filmbert)/gi);
		element.replaceChildren(...parts.map(part => {
			if (!/^filmbert$/i.test(part)) return document.createTextNode(part);
			const word = document.createElement("span");
			word.className = "filmbert-word";
			word.textContent = part;
			return word;
		}));
	}

	function openPhotoViewer(photoButton) {
		const image = photoButton.querySelector("img");
		photoViewerImage.src = image.dataset.fullSrc || image.src;
		photoViewerImage.alt = photoButton.dataset.photoAlt || photoButton.getAttribute("aria-label");
		setFilmbertText(photoViewer.querySelector("figcaption"), photoButton.dataset.photoCaption || 'Aus "Das was da noch so ist"');
		photoViewer.showModal();
		photoViewerClose.focus();
	}

	roomWall.querySelectorAll(".room-photo").forEach(photo => {
		photo.querySelector("img").draggable = false;
		photo.title = "Anklicken zum Vergrößern · Klicken und ziehen zum Verschieben";
		makeMovable(photo, roomWall, getRoomPhotoLayoutKey(photo));
	});
	roomWall.addEventListener("click", event => {
		const photoButton = event.target.closest(".room-photo");
		if (!photoButton) return;
		openPhotoViewer(photoButton);
	});
	const introBioPolaroid = document.querySelector(".intro-bio-polaroid");
	const portraitFrame = document.getElementById("portrait-frame");
	introBioPolaroid.dataset.originalImage = introBioPolaroid.querySelector("img").getAttribute("src");
	introBioPolaroid.addEventListener("pointerenter", updateBioDrawingPreview);
	introBioPolaroid.addEventListener("pointerleave", updateBioDrawingPreview);
	applySavedDragPosition(introBioPolaroid, getSavedLayoutItem("intro-bio-polaroid"));
	makeMovable(introBioPolaroid, introBioPolaroid.parentElement, "intro-bio-polaroid", updatePortraitFrameState);
	updatePortraitFrameState();
	window.addEventListener("resize", updatePortraitFrameState);
	resetPolaroidsButtons.forEach(button => button.addEventListener("click", resetPolaroidLayout));
	drawingTool.addEventListener("click", () => {
		setDrawingMode(!drawingMode);
	});
	window.addEventListener("pointerdown", beginDrawing, true);
	window.addEventListener("pointermove", continueDrawing, true);
	window.addEventListener("pointerup", finishDrawing, true);
	window.addEventListener("pointercancel", finishDrawing, true);
	window.addEventListener("click", blockPageInteraction, true);
	window.addEventListener("contextmenu", blockContextMenu, true);
	window.addEventListener("dragstart", blockPageInteraction, true);
	window.addEventListener("keydown", event => {
		if (!drawingMode) return;
		if (event.key === "Tab") {
			trapDrawingModeTab(event);
			return;
		}
		blockPageInteraction(event);
	}, true);
	window.addEventListener("blur", () => {
		if (!activeStroke) return;
		activeStroke = null;
		saveDrawings();
	});
	const aboutPolaroid = document.querySelector(".about-polaroid");
	aboutPolaroid.dataset.originalImage = aboutPolaroid.querySelector("img").getAttribute("src");
	aboutPolaroid.addEventListener("pointerenter", updateBioDrawingPreview);
	aboutPolaroid.addEventListener("pointerleave", updateBioDrawingPreview);
	aboutPolaroid.addEventListener("click", () => openPhotoViewer(aboutPolaroid));
	photoViewerClose.addEventListener("click", () => photoViewer.close());
	photoViewer.addEventListener("click", event => {
		if (event.target === photoViewer) photoViewer.close();
	});
	dialog.addEventListener("close", () => {
		frame.replaceChildren();
		frame.hidden = true;
	});
	photoViewer.addEventListener("close", () => {
		photoViewerImage.removeAttribute("src");
	});

	renderProjects();
	updateDrawingCanvasSize();
	restoreSavedDrawings();
	if ("ResizeObserver" in window) {
		const drawingCanvasResizeObserver = new ResizeObserver(updateDrawingCanvasSize);
		drawingCanvasResizeObserver.observe(document.documentElement);
	}
	window.requestAnimationFrame(() => window.requestAnimationFrame(randomizeRoomPhotos));
	if (document.fonts && document.fonts.ready) {
		document.fonts.ready.then(() => {
			randomizeRoomPhotos();
			drawWoolString();
			updateDrawingCanvasSize();
		});
	}
	window.addEventListener("resize", drawWoolString, { passive: true });
	window.addEventListener("resize", updateDrawingCanvasSize, { passive: true });
	let roomLayoutTimer;
	window.addEventListener("resize", () => {
		window.clearTimeout(roomLayoutTimer);
		roomLayoutTimer = window.setTimeout(randomizeRoomPhotos, 180);
	}, { passive: true });
})();
