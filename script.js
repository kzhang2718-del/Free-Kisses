// The link to your model provided by Teachable Machine export panel
// Since we are hosting the files locally on GitHub Pages alongside this script,
// we set the URL to the current directory ("./")
const URL = "./";

let model, webcam, maxPredictions;
let isPlaying = false;

// Load the image model and setup the webcam
async function init() {
    if (isPlaying) return; // Prevent multiple starting

    // Update UI state
    document.getElementById("start-btn").innerText = "Loading...";

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    try {
        // load the model and metadata
        // Refer to tmImage.loadFromFiles() in the API to support files from a file picker
        // or files from your local hard drive
        // Note: the pose library adds "tmImage" object to your window (window.tmImage)
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();

        // Convenience function to setup a webcam
        const flip = true; // whether to flip the webcam
        webcam = new tmImage.Webcam(400, 400, flip); // width, height, flip
        await webcam.setup(); // request access to the webcam
        await webcam.play();
        window.requestAnimationFrame(loop);

        // append elements to the DOM
        document.getElementById("webcam-container").innerHTML = ""; // Clear any placeholders
        document.getElementById("webcam-container").appendChild(webcam.canvas);
        

        // Hide the button after successful initialization
        document.getElementById("start-btn").style.display = "none";
        isPlaying = true;
    } catch (error) {
        console.error("Error loading the model or webcam:", error);
        document.getElementById("start-btn").innerText = "Error: Check Console";
    }
}

async function loop() {
    webcam.update(); // update the webcam frame
    await predict();
    window.requestAnimationFrame(loop);
}

// run the webcam image through the image model
async function predict() {
    // predict can take in an image, video or canvas html element
    const prediction = await model.predict(webcam.canvas);
    
    let isKissing = false;
    
    for (let i = 0; i < maxPredictions; i++) {
        // Check if "Kiss" label is detected with high confidence
        // Uses lower case to avoid case sensitivity issues 
        if (prediction[i].className.toLowerCase() === "kiss" && prediction[i].probability > 0.80) {
            isKissing = true;
        }
    }
    
    // Toggle the kiss overlay based on whether a kiss is detected
    const overlay = document.getElementById("kiss-overlay");
    if (isKissing) {
        overlay.classList.add("active");
    } else {
        overlay.classList.remove("active");
    }
}
