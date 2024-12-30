import { FaMicrophone, FaSearch } from "react-icons/fa";
import useSpeechToText from "@/hooks/useSpeechToText"; // Hook'u import ettik

export default function SearchInput({
  q,
  handleChange,
  placeholder
}: {
  q?: string;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  // const { text, isRecording, startRecording, stopRecording } =
  //   useSpeechToText(); // Hook'tan verileri alıyoruz

  // // Handle microphone button click to start/stop recording
  // const handleMicrophoneClick = () => {
  //   if (isRecording) {
  //     stopRecording();
  //   } else {
  //     startRecording();
  //   }
  // };

  return (
    <div className="relative mx-auto flex min-h-full w-full items-center gap-2 rounded-full  bg-gray-100 px-6  dark:bg-gray-900 dark:bg-opacity-60">
      <button>
        <FaSearch className="text-gray-600" />
      </button>
      <input
        type="text" // Sesli yazıyı veya manuel girilen metni kullanıyoruz
        onChange={e => {
          handleChange && handleChange(e); // Kullanıcının manuel girişi
        }}
        placeholder={placeholder}
        name="q"
        id="q"
        className="w-full  rounded-full bg-transparent py-2  outline-none"
      />
      {/* <button onClick={handleMicrophoneClick}>
        <FaMicrophone className="text-gray-600" />
      </button> */}
    </div>
  );
}
