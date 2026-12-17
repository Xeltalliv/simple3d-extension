const hash = location.hash ? location.hash.substring(1).split(",") : [];
const formatter = new Intl.DateTimeFormat("en", {
	dateStyle: "medium",
});
const main = document.getElementById("content");
main.textContent = "";
for(const version of log) {
	const br = document.createElement("br");
	const content = document.createElement("section");
	const title = document.createElement("h2");
	const titleA = document.createElement("a");
	const jsA = document.createElement("a");
	const space = document.createTextNode(" ");
	const time = document.createElement("time");
	const list = document.createElement("ul");

	content.id = version.version;
	title.textContent = version.version;
	title.style.margin = "0";
	titleA.href = version.pr;
	titleA.target = "_blank";
	jsA.textContent = "js file";
	jsA.href = version.js;
	jsA.target = "_blank";
	jsA.classList.add("js-file");
	time.textContent = ""+formatter.format((new Date(version.time)).getTime())+"";
	time.datetime = version.time;
	time.classList.add("changelog-time");
	content.classList.add("content");
	if (hash.includes(version.version)) content.classList.add("content-focus");

	for (const changeText of version.changes) {
		const changeEl = document.createElement("li");
		changeEl.textContent = changeText;
		list.append(changeEl);
	}
	titleA.append(title);
	content.append(titleA, jsA, space, time, list);
	main.append(content, br);
}

