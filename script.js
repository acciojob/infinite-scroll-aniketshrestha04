const list = document.getElementById("infi-list");
let itemCount = 0;

function addItem(count) {
	for (let i = 0; i < count; i++) {
		itemCount++;
		const li = document.createElement("li");
		li.textContent = `Item ${itemCount}`;
		list.appendChild(li);
	}
}

addItem(10);

list.addEventListner("scroll", () => {
	if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
		addItem(2);
	}
});
