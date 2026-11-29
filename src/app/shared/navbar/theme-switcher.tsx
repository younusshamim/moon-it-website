import { useTheme } from "next-themes";
import { IoMdMoon } from "react-icons/io";
import { MdSunny } from "react-icons/md";

const ThemeSwitcher = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div
      className="text-2xl cursor-pointer mx-4"
      title="Toggle theme"
      onClick={toggleTheme}
    >
      {/* CSS picks the icon, so server and client markup always match. */}
      <IoMdMoon className="dark:hidden" />
      <MdSunny className="hidden dark:block" />
    </div>
  );
};

export default ThemeSwitcher;
