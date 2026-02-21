import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@uidotdev/usehooks";
import { clsx } from "clsx";
import { Search } from "lucide-react";

const SearchBar = ({
  placeholder = "Search... (Ctrl+/)",
  className,
}: {
  placeholder?: string;
  className?: string;
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("filter");
  const [searchValue, setSearchValue] = useState(filter || "");
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedSearchValue = useDebounce(searchValue, 500);

  useEffect(() => {
    const handleKeyDownEvent = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "/") {
        event.preventDefault();
        inputRef.current?.focus();
      }
      if (event.key === "Escape") {
        inputRef.current?.blur();
      }
    };

    document.addEventListener("keydown", handleKeyDownEvent);

    return () => {
      document.removeEventListener("keydown", handleKeyDownEvent);
    };
  }, []);

  useEffect(() => {
    const newParams = new URLSearchParams(searchParams.toString());
    if (debouncedSearchValue) {
      newParams.set("filter", debouncedSearchValue);
    } else {
      newParams.delete("filter");
    }
    setSearchParams(newParams);
  }, [debouncedSearchValue, searchParams, setSearchParams]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  return (
    <div className={clsx("relative w-full md:w-72", className)}>
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        className="pl-10"
        placeholder={placeholder}
        ref={inputRef}
        value={searchValue}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBar;
