const radios = document.querySelectorAll('input[name="frame"]');
const canvasOptions = document.querySelectorAll('input[name="canvas"]');
const frames = document.querySelectorAll('.upperframe');
const canvasList = document.querySelectorAll('.canvas');

function switchFrame() {
    frames.forEach(frame => {
        frame.classList.remove('active');
        frame.style.display = 'none';
    });

    const selected = document.querySelector('input[name="frame"]:checked');

    if (selected) {
        const frame = document.getElementById(selected.id + 'Frame');

        frame.style.display = 'block';

        // Fade-Effekt ermöglichen
        requestAnimationFrame(() => {
            frame.classList.add('active');
        });
    }
}

radios.forEach(radio => {
    radio.addEventListener('change', switchFrame);
});

switchFrame();

/*function switchCanvas() {
    canvasList.forEach(c => {
        c.classList.remove('active');
        c.style.display = 'none';
    });

    const selected = document.querySelector('input[name="canvas"]:checked');

    if (selected) {
        const canvas = document.getElementById(selected.id + 'Canvas');

        canvas.style.display = 'block';

        // Fade-Effekt ermöglichen
        requestAnimationFrame(() => {
            canvas.classList.add('active');
        });
    }
}*/

/*canvasOptions.forEach(radio => {
    radio.addEventListener('change', switchCanvas);
});*/

function changePhoto(i, a) {
  if(document.getElementById(`photo{i}`)){
    document.getElementById(`photo{i}`).src=a;
  }
}