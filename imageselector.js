const radios = document.querySelectorAll('input[name="frame"]');
const frames = document.querySelectorAll('.upperframe');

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

function changePhoto(i, a) {
  if(document.getElementById(`photo{i}`)){
    document.getElementById(`photo{i}`).src=a;
  }
}