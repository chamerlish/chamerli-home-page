document.addEventListener("DOMContentLoaded", function () {
  const event = new CustomEvent('colorSwitched', {
  detail: {
    message: 'The switch button was pressed!',
    timestamp: Date.now()
  }
  });

  // Define your color modes
  const modes = [
    {
      // Mode 4: greenish/brown
      bgGradient: "radial-gradient(circle at center, #a1ad8c 0%, #8a8c4c 50%, #483a2e 100%)",
      borderGradient: "linear-gradient(45deg, #a1ad8c, #8a8c4c, #483a2e)",
      heading: "#f2f2f2",
      panelBg: "rgba(0, 0, 0, 0.3)",
      text: "#fff",
      // Button shadow overrides for Mode 4
      buttonShadowDark: "#483a2e",
      buttonShadowLight: "#a1ad8c"
    },

    {
      // Mode 3: yellow + blue
      bgGradient: "radial-gradient(circle at center, #f7e9c4 0%, #6389b5 100%)",
      borderGradient: "linear-gradient(45deg, #f7e9c4, #6389b5)",
      heading: "#f7e9c4",
      panelBg: "rgba(0, 0, 0, 0.3)",
      text: "#fff",
      // Button shadow overrides for Mode 3
      buttonShadowDark: "#6389b5",
      buttonShadowLight: "#f7e9c4"
    },
    
    {
      // Mode 2: pink/red + brown
      bgGradient: "radial-gradient(circle at center, #f6cb57 0%, #6d1945 100%)",
      borderGradient: "linear-gradient(45deg, #6d1945, #f6cb57)",
      heading: "#fff",
      panelBg: "rgba(0, 0, 0, 0.3)",
      text: "#fff",
      // Button shadow overrides for Mode 2
      buttonShadowDark: "#6d1945",
      buttonShadowLight: "#f6cb57"
    },

    {
      // Mode 1: original blue/purple
      bgGradient: "radial-gradient(circle at center, #3f375d 0%, #4b517b 50%, #6389b5 100%)",
      borderGradient: "linear-gradient(45deg, #ddc8e3, #a8bede, #6389b5)",
      heading: "#ddc8e3",
      panelBg: "rgba(0, 0, 0, 0.35)",
      text: "#fff",
      // Button shadow overrides for Mode 1
      buttonShadowDark: "#4b517b",
      buttonShadowLight: "#a8bede"
    },

  ];
  
  // Grab the current mode from localStorage or default to 0
  var currentMode = parseInt(localStorage.getItem("mode")) || 0;
  window.currentMode = currentMode; 

  // Function to apply a mode to the document
  function applyMode(mode, useCrossfade = true) {;
    window.currentMode = currentMode; 
    console.log(modes[currentMode]);
    // Optionally crossfade the background
    if (useCrossfade) {
      crossfadeBackground(mode.bgGradient);
    } else {
      document.documentElement.style.setProperty("--bg-gradient", mode.bgGradient);
    }
    
    // Set general theme variables
    document.documentElement.style.setProperty("--border-gradient", mode.borderGradient);
    document.documentElement.style.setProperty("--heading-color", mode.heading);
    document.documentElement.style.setProperty("--panel-bg", mode.panelBg);
    document.documentElement.style.setProperty("--text-color", mode.text);

    // Set the button shadow variables if they exist
    if (mode.buttonShadowDark) {
      document.documentElement.style.setProperty("--button-shadow-dark", mode.buttonShadowDark);
    }
    if (mode.buttonShadowLight) {
      document.documentElement.style.setProperty("--button-shadow-light", mode.buttonShadowLight);
    }
    
  }

  // Apply the initial mode without crossfade on page load
  applyMode(modes[currentMode], false);

  // Grab the mode switcher element and attach a click listener
  const modeSwitcher = document.getElementById("modeSwitcher");
  if (modeSwitcher) {
    modeSwitcher.addEventListener("click", () => {
	// Cycle to the next mode
	currentMode = (currentMode + 1) % modes.length;
	localStorage.setItem("mode", currentMode);
	window.currentMode = currentMode; 

	applyMode(modes[currentMode]);

	dispatchEvent(new Event("colorSwitched")); 
	});

  }

  // Helper function to crossfade the background
  function crossfadeBackground(newGradient) {
    const currentInline = document.documentElement.style.getPropertyValue("--bg-gradient");
    const oldGradient = currentInline || getComputedStyle(document.documentElement).getPropertyValue("--bg-gradient").trim();
    
    // Set the new gradient
    document.documentElement.style.setProperty("--bg-gradient", newGradient);
    
    // Create an overlay with the old gradient
    const overlay = document.createElement("div");
    overlay.className = "gradient-overlay";
    overlay.style.background = oldGradient;
    document.body.appendChild(overlay);
    
    // Force reflow then fade out
    overlay.offsetHeight; // just to trigger layout
    overlay.style.opacity = "0";
    
    // Remove overlay after transition
    overlay.addEventListener("transitionend", () => {
      document.body.removeChild(overlay);
    });
  }
});

