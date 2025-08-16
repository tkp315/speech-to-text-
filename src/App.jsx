import { FaMicrophone } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";
import { FiCopy } from "react-icons/fi";

function App() {
  const [isListening, setIsListening] = useState(false);
  const [text, setText] = useState("");
  const [textArray, setTextArray] = useState([]);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const micRef = useRef(null);

  useEffect(() => {
    if (SpeechRecognition) {
      micRef.current = new SpeechRecognition();
      micRef.current.continuous = true;
      micRef.current.interimResults = false;
      micRef.current.lang = "en-US";
    }
  }, [SpeechRecognition]);

  useEffect(() => {
    if (!micRef.current) return;

    if (isListening) {
      micRef.current.start();
      micRef.current.onend = () => {
        console.log("continue...");
        micRef.current.start();
      };
    } else {
      micRef.current.stop();
      micRef.current.onend = () => {
        console.log("Mic stopped");
        // const handler =setTimeout(()=>setTextArray([]),60000)

        // clearInterval(handler);
      };
    }

    micRef.current.onstart = () => {
      console.log("Mic is on");
    };

    micRef.current.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      console.log("TRANSCRIPT", transcript);
      setTextArray((prev) => {
        const isStored = prev.includes(transcript);
        if (isStored) return prev;
        return [...prev, transcript];
      });
      setText(transcript);
    };

    micRef.current.onerror = (event) => {
      console.log("Mic error:", event.error);
    };
  }, [isListening]);
   const handleNew = ()=>{
    setTextArray([])
    setText("")
    setIsListening(true)
   }
  return (
    <div className="flex min-h-screen justify-center items-center bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="w-80 bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-6 justify-center items-center">
        <h1 className="text-center font-bold text-2xl text-amber-600">
          Speech to Text
        </h1>

        <div className="relative">
          <div
            onClick={() => setIsListening(true)}
            className="rounded-full w-20 h-20 bg-gradient-to-br from-red-400 to-red-600 flex justify-center items-center shadow-lg cursor-pointer"
          >
            <FaMicrophone className="text-white text-3xl" />
          </div>
          {isListening && (
            <span className="absolute inset-0 rounded-full animate-ping bg-red-400 opacity-30"></span>
          )}
        </div>

        {isListening ? (
          <p className="text-gray-600 text-sm text-center">Listening...</p>
        ) : text.length !== 0 ? (
          <div className="w-72 px-2 py-2 mx-1 my-1 border border-amber-100 shadow-md bg-white/20">
            <button 
            onClick={()=>navigator.clipboard.writeText(textArray.join(" "))}
            className=" cursor-pointer">
                <FiCopy className="text-blue-500 text-xl "/>
            </button>
            <p className="text-gray-700 font-semibold text-lg  text-justify">
              {textArray.map((text) => (
               text + " "
              ))}
            </p>
          </div>
        ) : (
          <p className="text-gray-600 text-sm text-center">
            Tap the microphone to start speaking
          </p>
        )}
        {!isListening && (
          <button
            onClick={handleNew}
            className=" cursor-pointer underline"
          >
            {" "}
            New
          </button>
        )}

        {isListening && (
          <button
            onClick={() => setIsListening(false)}
            className=" cursor-pointer underline"
          >
            {" "}
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
