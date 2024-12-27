"use client";

import { useTheme } from "next-themes";
import { SunIcon } from "@heroicons/react/24/outline";
import { MoonIcon } from "@sanity/icons";

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="inline-flex items-center rounded-lg bg-gray-50 bg-opacity-90 p-2 dark:bg-gray-900">
      {theme != "dark" ? (
        <SunIcon className="mr-2 h-4 w-4" />
      ) : (
        <MoonIcon className="mr-2 h-4 w-4" />
      )}
      <select
        name="themeSwitch"
        className="dark:bg bg-gray-50 bg-opacity-90 dark:bg-gray-900"
        value={theme}
        onChange={e => setTheme(e.target.value)}>
        <option className="w-full" value="system">
          System
        </option>
        <option className="w-full" value="dark">
          Dark
        </option>
        <option className="w-full" value="light">
          Light
        </option>
      </select>
    </div>
  );
};

export default ThemeSwitch;
