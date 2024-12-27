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
    <div className="relative mx-auto flex min-h-[44px] w-full items-center gap-5 rounded-[24px]  bg-white px-6 shadow dark:bg-gray-900 dark:bg-opacity-60">
      {/* <button onClick={handleMicrophoneClick}>
        <FaMicrophone className="text-gray-600" />
      </button> */}
      <input
        type="text" // Sesli yazıyı veya manuel girilen metni kullanıyoruz
        onChange={e => {
          handleChange && handleChange(e); // Kullanıcının manuel girişi
        }}
        placeholder={placeholder}
        name="q"
        id="q"
        className="w-full rounded-md  bg-transparent px-3 py-2  outline-none"
      />
      <button>
        <FaSearch className="text-gray-600" />
      </button>
    </div>
  );
}
