import SearchInput from "@/components/ui/search";
export default function Sidebar(props) {
  return (
    <div className="mt-5 font-sans">
      <Searchbar />
    </div>
  );
}

function Searchbar() {
  return (
    <div className="px-5 md:px-0">
      <h3 className="text-center text-2xl font-bold dark:text-white">
        Haber Ara
      </h3>
      <form action="/search" method="GET" className="mt-4">
        <SearchInput placeholder="Güncel haber ara..." />
      </form>
    </div>
  );
}
