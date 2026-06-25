import { useEffect, useState, useCallback } from "react";
import { App as CapApp } from "@capacitor/app";
import { ACTIVITIES } from "./data.js";
import { useShake } from "./lib/useShake.js";

import HomeScreen from "./screens/HomeScreen.jsx";
import PickerScreen from "./screens/PickerScreen.jsx";
import AboutScreen from "./screens/AboutScreen.jsx";
import BreathingScreen from "./screens/BreathingScreen.jsx";
import ColourFocusScreen from "./screens/ColourFocusScreen.jsx";
import GratitudeScreen from "./screens/GratitudeScreen.jsx";
import SilenceTimerScreen from "./screens/SilenceTimerScreen.jsx";
import BubblePopScreen from "./screens/BubblePopScreen.jsx";
import TapTheDotScreen from "./screens/TapTheDotScreen.jsx";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [index, setIndex] = useState(() => Math.floor(Math.random() * ACTIVITIES.length));

  const goHome = useCallback(() => setScreen("home"), []);
  const activity = ACTIVITIES[index];

  const shuffle = useCallback(() => {
    setIndex((i) => (i + 1) % ACTIVITIES.length);
  }, []);

  // Shake → next activity + back to home.
  useShake(() => {
    setIndex((i) => (i + 1) % ACTIVITIES.length);
    setScreen("home");
  });

  // Android hardware back button: leave activity → home, or exit from home.
  useEffect(() => {
    let sub;
    CapApp.addListener("backButton", () => {
      setScreen((s) => {
        if (s === "home") {
          CapApp.exitApp();
          return s;
        }
        return "home";
      });
    }).then((s) => (sub = s));
    return () => sub && sub.remove();
  }, []);

  switch (screen) {
    case "picker":
      return (
        <PickerScreen
          activities={ACTIVITIES}
          onSelect={(i) => {
            setIndex(i);
            setScreen(ACTIVITIES[i].screen);
          }}
          onBack={goHome}
        />
      );
    case "about":
      return <AboutScreen onBack={goHome} />;
    case "breathing":
      return <BreathingScreen onBack={goHome} />;
    case "colour":
      return <ColourFocusScreen onBack={goHome} />;
    case "gratitude":
      return <GratitudeScreen onBack={goHome} />;
    case "silence":
      return <SilenceTimerScreen onBack={goHome} />;
    case "bubble":
      return <BubblePopScreen onBack={goHome} />;
    case "tapdot":
      return <TapTheDotScreen onBack={goHome} />;
    default:
      return (
        <HomeScreen
          activity={activity}
          onShuffle={shuffle}
          onStart={() => setScreen(activity.screen)}
          onBrowse={() => setScreen("picker")}
          onAbout={() => setScreen("about")}
        />
      );
  }
}
