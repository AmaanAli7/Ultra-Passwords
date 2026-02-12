import React, { useEffect, useRef, useState } from "react";

const App = () => {



const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };



  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [savedPassword, setSavedPassword] = useState([]);
  const passwordRef = useRef(null);

  const generatePassword = () => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (number) str += "1234567890";
    if (character) str += "!@#$%^&*()_+";

    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }

    setPassword(pass);
  };

  useEffect(() => {
    generatePassword();
  }, [length, number, character]);

  const copyPasswordToClipboard = () => {
    navigator.clipboard.writeText(password);
    passwordRef.current.select();
  };

  useEffect(() => {
  const startMusic = () => {
    audioRef.current.play();
    setIsPlaying(true);
    window.removeEventListener("click", startMusic);
  };

  window.addEventListener("click", startMusic);
}, []);


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black animate-pulse flex flex-col p-6">
      


      {/* Glass Card */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-full max-w-lg text-white">

        <h1 className="text-3xl font-bold text-center mb-6 tracking-wide bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          🔐 Ultra Password Generator
        </h1>

        {/* Password Field */}
        <div className="relative">
          <input
            ref={passwordRef}
            type="text"
            readOnly
            value={password}
            className="w-full bg-black/50 border border-cyan-400/40 text-cyan-300 px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="absolute right-2 top-2 bg-cyan-500 hover:bg-cyan-400 text-black px-3 py-1 rounded-lg font-semibold transition"
          >
            Copy
          </button>
        </div>

        {/* Length Slider */}
        <div className="mt-6">
          <label className="block mb-2 text-sm text-gray-300">
            Password Length: <span className="text-cyan-400 font-bold">{length}</span>
          </label>
          <input
            type="range"
            min="6"
            max="50"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        {/* Toggle Options */}
        <div className="flex justify-between mt-6">

          {/* Numbers */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={number}
              onChange={(e) => setNumber(e.target.checked)}
              className="accent-cyan-500 w-5 h-5"
            />
            <span>Include Numbers</span>
          </label>

          {/* Characters */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={character}
              onChange={(e) => setCharacter(e.target.checked)}
              className="accent-purple-500 w-5 h-5"
            />
            <span>Special Characters</span>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-8 gap-3">
          <button
            onClick={generatePassword}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-105 transition transform py-2 rounded-xl font-semibold shadow-lg"
          >
            Generate
          </button>

          <button
            onClick={() =>
              setSavedPassword([...savedPassword, password])
            }
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition transform py-2 rounded-xl font-semibold shadow-lg"
          >
            Save
          </button>

          <button
            onClick={() => {
              setLength(12);
              setNumber(false);
              setCharacter(false);
              setSavedPassword([]);
            }}
            className="flex-1 bg-red-500 hover:bg-red-600 transition py-2 rounded-xl font-semibold shadow-lg"
          >
            Reset
          </button>
        </div>

        {/* Saved Passwords */}
        {savedPassword.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-3 text-purple-400">
              🔒 Saved Passwords
            </h2>
            <div className="max-h-40 overflow-y-auto space-y-2 pr-2">
              {savedPassword.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-black/40 border border-purple-400/30 px-4 py-2 rounded-lg text-sm text-gray-300 flex justify-between"
                >
                  <span>{idx + 1}. {item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

<br />
     <div className=" flex flex-col">
       {/* Background Audio */}
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <button
        onClick={toggleMusic}
        className="bg-cyan-500 px-6 py-3 rounded-xl font-bold hover:scale-105 flex flex-col transition"
      >
        {isPlaying ? "🔇 Stop Music" : "🎵 Play Music"}
      </button>
     </div>
    </div>
  );
};

export default App;
