const radios = document.querySelectorAll('input[name="frame"]');
const canvasOptions = document.querySelectorAll('input[name="canvas"]');

const frames = document.querySelectorAll('.upperframe');
const photos = document.querySelectorAll('.photo');
const canvasList = document.querySelectorAll('.canvas');

let photoHeight = document.getElementById('photo1')?.height;

/// Aspect ratio setting
function adaptHeights(){
    photoHeight = document.getElementById('photo1')?.height;
    boundary= 0;
    frames.forEach(frame => {
        frame.height = photoHeight + boundary;
    });
    canvasList.forEach(c => {
        c.height = photoHeight + boundary;
    });
}
// to do add fixed height function and make toggle switch work

/// Choose a frame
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

/// Choose a canvas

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

/// Change transparency
const transparencySelection = document.getElementById("transparency");

transparencySelection.addEventListener("change", (event) => {
  let canvasVis = 0.9;
  let frameTrans = 0.75;
  switch(event.target.value){
    case "1":
      frames.forEach(frame => {
        frame.style.opacity = frameTrans;
      });
      photos.forEach(photo => {
        photo.style.opacity = 1;
      });
      break;
    case "2":
      frames.forEach(frame => {
        frame.style.opacity = 1;
      });
      photos.forEach(photo => {
        photo.style.opacity = canvasVis;
      });
      break;
    case "3":
      frames.forEach(frame => {
        frame.style.opacity = frameTrans;
      });
      photos.forEach(photo => {
        photo.style.opacity = canvasVis;
      });
      break;
    default:
      frames.forEach(frame => {
        frame.style.opacity = 1;
      });
      photos.forEach(photo => {
        photo.style.opacity = 1;
      });
      break;
  }
});

function changePhoto(i, a) {
  if(document.getElementById(`photo{i}`)){
    document.getElementById(`photo{i}`).src=a;
  }
}