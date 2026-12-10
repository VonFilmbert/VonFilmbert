# Add or edit a project

1. Put the new project photo in the `images` folder.
2. Open `assets/js/onesite.js` and find the `PROJECT CONTENT` comment above `const projects`.
3. Edit an existing entry's `title`, `date`, `category`, `image`, `description`, `role`, `tools`, or video URL. The `role` and `tools` values appear in two columns in the project popup.
4. To add a project, copy this entry into the `projects` list and replace its example values:

```js
{
	title: "Project name",
	date: "Month year",
	category: "Short film",
	image: "images/project-photo.jpg",
	description: "A short project description.",
	role: "SUPERHERO SUNSHINE STAR",
	tools: "STICKS AND STONES",
	videos: [{ label: "Watch project", url: "https://example.com/video" }]
},
```

Replace the `role` and `tools` example text with your own details. If either value is empty, the popup shows the placeholder instead. Each entry creates one Polaroid. Its video starts when the Polaroid is opened. For separate videos, add one entry per video with its own image and URL.

Save the file and reload `index.html` to preview. To publish, upload the updated JavaScript and any new images to the website, keeping the same folder paths.
