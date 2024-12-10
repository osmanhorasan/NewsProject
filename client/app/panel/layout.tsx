import Navs from "./components/navs/Navs"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Navs />
      {children}
    </div>
  )
}
