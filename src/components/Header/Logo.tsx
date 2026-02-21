import routePath from "@/router/routePath";
import { Link } from "react-router";
import { logoImg } from "@/utils/constants/assets";
import { logoImgDark } from "@/utils/constants/assets";

const Logo = () => {
  return (
    <Link
      to={routePath.dashboard}
      className="flex items-center gap-2 transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
    >
      {/* <img className="w-14 mt-1 md:w-20 dark:hidden block" src={logoImg} /> */}
      {/* <img className="w-14 mt-1 md:w-20 hidden dark:block" src={logoImgDark} /> */}
      <div className="flex flex-col leading-none">
        <h1 className="text-lg md:text-xl font-bold tracking-tight text-foreground">
          CMS
          <span className="text-primary ml-1">Frontend</span>
        </h1>
      </div>
    </Link>
  );
};

export default Logo;
