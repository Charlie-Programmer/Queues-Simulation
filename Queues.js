let queue = [];
let counter = 1;

let isRemoving = false;

const queueContainer = document.getElementById("queue");
const peekDisplay = document.getElementById("peekDisplay");

const enqueueBtn = document.getElementById("enqueueBtn");
const dequeueBtn = document.getElementById("dequeueBtn");
const peekBtn = document.getElementById("peekBtn");

function updatePeek() {
    peekDisplay.textContent =
        queue.length === 0 ? "Front: None" : "Front: " + queue[0];
}

// ENQUEUE
enqueueBtn.addEventListener("click", () => {
    const value = counter++;
    queue.push(value);

    const circle = document.createElement("div");
    circle.classList.add("queue-item");
    circle.textContent = value;

    queueContainer.appendChild(circle);


    queueContainer.scrollTo({
        top: queueContainer.scrollHeight,
        behavior: "smooth"
    });

    updatePeek();
});

dequeueBtn.addEventListener("click", () => {
    if (queue.length === 0) return;
    if (isRemoving) return;

    isRemoving = true;

    const first = queueContainer.firstElementChild;

    if (!first) {
        queue.shift();
        isRemoving = false;
        return;
    }

    
    queue.shift();

    queueContainer.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    first.classList.add("removing");

    first.addEventListener("animationend", () => {
        first.remove();
        isRemoving = false;
        updatePeek(); 
    }, { once: true });
});

// PEEK
peekBtn.addEventListener("click", () => {
    if (queue.length === 0) return;

  
    queueContainer.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});