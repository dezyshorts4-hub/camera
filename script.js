const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const startBtn = document.getElementById("startBtn");

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: "environment" }
      },
      audio: false
    });

    video.srcObject = stream;

    video.onloadedmetadata = () => {
      resizeCanvas();
      requestAnimationFrame(drawEffect);
    };
  } catch (err) {
    alert("Kameraga ruxsat berilmadi yoki qurilmada kamera topilmadi.");
    console.error(err);
  }
}

function resizeCanvas() {
  canvas.width = video.videoWidth || window.innerWidth;
  canvas.height = video.videoHeight || window.innerHeight;
}

function drawEffect() {
  if (video.readyState >= 2) {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = frame.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const brightness = (r + g + b) / 3;

      data[i] = 0;
      data[i + 1] = Math.min(255, brightness * 1.4);
      data[i + 2] = 0;
    }

    ctx.putImageData(frame, 0, 0);
  }

  requestAnimationFrame(drawEffect);
}

startBtn.addEventListener("click", startCamera);
window.addEventListener("resize", resizeCanvas);