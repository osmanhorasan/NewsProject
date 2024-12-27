import React from "react";
import type { MenuProps } from "antd";
import { Menu } from "antd";
import { FaBlog } from "react-icons/fa";
import usePath from "react-use-path";
type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    key: "/yazilar",
    label: "Yazılar",
    icon: <FaBlog />,
  },
];

const Nav: React.FC = () => {
  const onClick: MenuProps["onClick"] = (e) => {
    window.location.href = e.key;
  };
  const [path, setPath] = usePath();

  return (
    <Menu
      onClick={onClick}
      className="tw-h-screen"
      style={{ width: 256 }}
      defaultSelectedKeys={[path.path]}
      defaultOpenKeys={[path.path]}
      mode="inline"
      items={items}
    />
  );
};

export default Nav;
