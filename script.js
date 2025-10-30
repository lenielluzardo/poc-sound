const audioContext = new (window.AudioContext || window.webkitAudioContext)();
console.log("looping", +1)

let soundBuffer = null;

function createSound(type, frequency, context) {
    const oscillator = audioContext.createOscillator();
    oscillator.type = type; // or "sine" "square", "sawtooth", "triangle"
    oscillator.frequency.value = frequency; // Frequency in Hz (A4 note)
    console.log("working from createNote")
    return oscillator
}

function playNote(e) {
    console.lg("Working from event listener", e)
    let noteName = e.target.innerText;
    console.log("note name:", noteName)
    console.log("notes", notes)
    let oscillator = notes.get(noteName)
    console.log("oscillator", oscillator);
//oscillator is actually soundbuffer

    if (oscillator !== undefined) {

        playSound(oscillator)
        // oscillator.connect(audioContext.destination);
        // oscillator.start();
        // oscillator.stop(audioContext.currentTime + 0.5); // Stop after 0.5 seconds
    }
}

let oscillatorConfig = { type: 'sine' }

let notesConfig = [
    { name: 'A', frequency: 440 },
    { name: 'B', frequency: 493.88 },
    { name: 'C', frequency: 261.63 },
    { name: 'D', frequency: 293.66 },
    { name: 'E', frequency: 329.63 },
    { name: 'F', frequency: 349.23 },
    { name: 'G', frequency: 392 },]

let notes = new Map();

notesConfig.forEach(note => {
    notes.set(note.name, createSoundBuffer(note.frequency))
});

// You can call playBeep() on a user interaction, e.g., button click
// document.getElementById("myButton").addEventListener("click", playBeep);

let btns = document.querySelectorAll('.btn');
console.log(btns)
btns.forEach(b => {
    b.addEventListener('click', playNote);
})
console.log("working")

function createSoundBuffer(frequency) {
    const duration = 0.5; // seconds
    const sampleRate = audioContext.sampleRate;
    const frameCount = sampleRate * duration;

    const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < frameCount; i++) {
        data[i] = Math.sin(2 * Math.PI * frequency * i / sampleRate); // 440Hz tone
    }

    return buffer;
}

// Initialize buffer once
// soundBuffer = createSoundBuffer();

// Play sound using the existing buffer
function playSound(soundBuffer) {
    const source = audioContext.createBufferSource();
    source.buffer = soundBuffer;
    source.connect(audioContext.destination);
    source.start();
}