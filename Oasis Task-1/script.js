const startBtn = document.getElementById("start-btn");
const userText = document.getElementById("user-text");
const assistantText = document.getElementById("assistant-text");

// Check browser support
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (!SpeechRecognition) {

    assistantText.innerHTML =
        "Speech Recognition not supported. Use Google Chrome.";

} else {

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    function speak(text) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.rate = 1;
        speech.pitch = 1;
        speech.volume = 1;
        window.speechSynthesis.speak(speech);
    }

    startBtn.addEventListener("click", () => {

        assistantText.innerHTML = "🎤 Listening...";

        try {
            recognition.start();
        } catch (error) {
            console.log(error);
        }
    });

    recognition.onresult = function(event) {

        let command =
            event.results[0][0].transcript.toLowerCase();

        userText.innerHTML = command;

        handleCommand(command);
    };

    recognition.onerror = function(event) {

        assistantText.innerHTML =
            "Error: " + event.error;

        console.log(event.error);
    };

    function handleCommand(command) {

        // Greetings
        if (
            command.includes("hello") ||
            command.includes("hi") ||
            command.includes("hey")
        ) {

            let response =
                "Hello my friend. How can I help you?";

            assistantText.innerHTML = response;
            speak(response);
        }

        // Time
        else if (command.includes("time")) {

            let time =
                new Date().toLocaleTimeString();

            let response =
                "Current time is " + time;

            assistantText.innerHTML = response;
            speak(response);
        }

        // Date
        else if (command.includes("date")) {

            let date =
                new Date().toLocaleDateString();

            let response =
                "Today's date is " + date;

            assistantText.innerHTML = response;
            speak(response);
        }

        // Open Google
        else if (
            command.includes("google")
        ) {

            assistantText.innerHTML =
                "Opening Google";

            speak("Opening Google");

            window.open(
                "https://www.google.com",
                "_blank"
            );
        }

        // Open YouTube
        else if (
            command.includes("youtube")
        ) {

            assistantText.innerHTML =
                "Opening YouTube";

            speak("Opening YouTube");

            window.open(
                "https://www.youtube.com",
                "_blank"
            );
        }

        // Open ChatGPT
        else if (
            command.includes("chatgpt")
        ) {

            assistantText.innerHTML =
                "Opening Chat GPT";

            speak("Opening Chat GPT");

            window.open(
                "https://chatgpt.com",
                "_blank"
            );
        }

        // Open Gmail
        else if (
            command.includes("gmail")
        ) {

            assistantText.innerHTML =
                "Opening Gmail";

            speak("Opening Gmail");

            window.open(
                "https://mail.google.com",
                "_blank"
            );
        }

        // Open Instagram
        else if (
            command.includes("instagram")
        ) {

            assistantText.innerHTML =
                "Opening Instagram";

            speak("Opening Instagram");

            window.open(
                "https://www.instagram.com",
                "_blank"
            );
        }

        // Search anything
        else {

            assistantText.innerHTML =
                "Searching Google for " + command;

            speak(
                "Searching Google for " + command
            );

            window.open(
                `https://www.google.com/search?q=${encodeURIComponent(command)}`,
                "_blank"
            );
        }
    }
}