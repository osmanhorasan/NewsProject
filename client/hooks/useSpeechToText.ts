import { useState } from "react";

const useSpeechToText = () => {
  const [text, setText] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // Tarayıcıda SpeechRecognition API'sinin desteklenip desteklenmediğini kontrol et
  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  // Ses kaydını başlat
  const startRecording = () => {
    if (SpeechRecognition) {
      recognition.start();
      setIsRecording(true);

      recognition.onstart = () => {
        console.log("Ses kaydı başladı...");
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setText(prevText => prevText + " " + transcript); // Yeni metni ekle
      };

      recognition.onend = () => {
        setIsRecording(false);
        console.log("Ses kaydı sona erdi.");
      };
    } else {
      alert("Tarayıcınızda SpeechRecognition API'si desteklenmiyor.");
    }
  };

  // Ses kaydını durdur
  const stopRecording = () => {
    if (SpeechRecognition) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  return {
    text,
    isRecording,
    startRecording,
    stopRecording
  };
};

export default useSpeechToText;
