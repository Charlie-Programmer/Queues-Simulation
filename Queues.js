let queue = [];
let counter = 1;


function enqueue() {
  queue.push(counter++);
  renderTree();
}

function dequeue() {
  if (queue.length === 0) {
    console.log("Queue is empty");
    return;
  }
  queue.shift();
  renderTree();
}

function peek() {
  if (queue.length === 0) {
    console.log("Queue is empty");
    return;
  }
  console.log("Front: " + queue[0]);
  renderTree(true);
}


function renderTree(highlightFront = false) {
  const container = document.getElementById("tree-inner");
  container.innerHTML = "";

  const width = container.clientWidth;

  queue.forEach((value, index) => {
    const node = document.createElement("div");
    node.className = "node";
    node.innerText = value;

    if (highlightFront && index === 0) {
      node.classList.add("front");
    }


    const level = Math.floor(Math.log2(index + 1));
    const levelNodes = Math.pow(2, level);
    const indexInLevel = index - (levelNodes - 1);

    const compactWidth = width * 0.6;

    const spacing = compactWidth / (levelNodes + 1);
    const x = (width - compactWidth) / 2 + spacing * (indexInLevel + 1);

    const y = 40 + level * 60; 

    node.style.left = `${x - 20}px`;
    node.style.top = `${y}px`;

    container.appendChild(node);


    if (index !== 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      drawLine(container, index, parentIndex);
    }
  });
}

// LINES 
function drawLine(container, childIndex, parentIndex) {
  const nodes = container.getElementsByClassName("node");
  const child = nodes[childIndex];
  const parent = nodes[parentIndex];

  if (!child || !parent) return;

  const line = document.createElement("div");
  line.className = "line";

  const x1 = parent.offsetLeft + parent.offsetWidth / 2;
  const y1 = parent.offsetTop + parent.offsetHeight / 2;
  const x2 = child.offsetLeft + child.offsetWidth / 2;
  const y2 = child.offsetTop + child.offsetHeight / 2;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.hypot(dx, dy);

  if (distance === 0) return;

  const radius = parent.offsetWidth / 2;

  const unitX = dx / distance;
  const unitY = dy / distance;

  const startX = x1 + unitX * radius;
  const startY = y1 + unitY * radius;
  const endX = x2 - unitX * radius;
  const endY = y2 - unitY * radius;

  const newDx = endX - startX;
  const newDy = endY - startY;

  const length = Math.hypot(newDx, newDy);
  const angle = Math.atan2(newDy, newDx) * (180 / Math.PI);

  line.style.position = "absolute";
  line.style.width = `${length}px`;
  line.style.height = "2px";
  line.style.left = `${startX}px`;
  line.style.top = `${startY}px`;
  line.style.transform = `rotate(${angle}deg)`;
  line.style.transformOrigin = "0 0";

  container.appendChild(line);
}