import ThemeSwitch from "./themeSwitch";

export default function Footer(props: any) {
  return (
    <>
      <div className="mt-10 border-t border-gray-100 py-5 dark:border-gray-800">
        <div className="text-center text-sm">
          Copyright © {new Date().getFullYear()} {props?.copyright}.
          All rights reserved.
        </div>
        <ThemeSwitch />
      </div>
    </>
  );
}
