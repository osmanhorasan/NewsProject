"use client";

import { useTheme } from "next-themes";
import { SunIcon } from "@heroicons/react/24/outline";
import { MoonIcon } from "@sanity/icons";

const ThemeSwitch = () => {
  //   const [mounted, setMounted] = useState(false);
  //   const { resolvedTheme, setTheme } = useTheme();
  const { theme, setTheme } = useTheme();
  // useEffect only runs on the client, so now we can safely show the UI
  //   useEffect(() => {
  //     setMounted(true);
  //   }, []);

  //   if (!mounted) {
  //     return null;
  //   }

  return (
    <div className="inline-flex items-center p-2 bg-gray-50 dark:bg-gray-900 bg-opacity-90 rounded-lg">
      {theme != "dark" ?
        <SunIcon className="w-4 h-4 mr-2" /> :
        <MoonIcon className="w-4 h-4 mr-2" />}
      <select
        name="themeSwitch"
        className="bg-gray-50 dark:bg dark:bg-gray-900 bg-opacity-90"
        value={theme}
        onChange={e => setTheme(e.target.value)}>
        <option className="w-full" value="system">System</option>
        <option className="w-full" value="dark">Dark</option>
        <option className="w-full" value="light">Light</option>
      </select>
    </div>
  );
};

export default ThemeSwitch;
