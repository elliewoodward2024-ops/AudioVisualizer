const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

file.onchange = () => { 
    if (!file.isDefaultNamespace.length) 
        return;

    audio.src = URL.createObjectURL(file.files[0]);
}

let audioCtx;
let analyser;
let data;

audio.onplay = () => {
    if (!audioCtx) {
        audioCtx = new AudioContext();
        const source = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        source.connect(analyser);
        analyser.connect(audioCtx.destination);
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        
        data = new Uint8Array(analyser.frequencyBinCount);
        draw();
    }
    audioCtx.resume();
}


function draw() {

    analyser.getByteFrequencyData(data);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barWidth = canvas.width / data.length;
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, "#8b5cf6");
    gradient.addColorStop(0.5, "#ec4899");
    gradient.addColorStop(1, "#38bdf8");

    ctx.fillStyle = gradient;
    // ctx.fillStyle = `hsl(${i / data.length * 360 + 5}, 80%, 60%)`;
    for (let i=0; i< data.length; i++){
        const height = (data[i] / 255) * canvas.height;
        // ctx.fillStyle = `hsl(${i / data.length * 360 + 5}, 80%, 60%)`;
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = gradient;
        ctx.arc(
            i * barWidth,
            canvas.height / 2,
            height / 2,
            0,
            Math.PI * 2
        );
        ctx.stroke();
    }
requestAnimationFrame(draw);
}

