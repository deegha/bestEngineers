import {Navigation} from "@/components";

interface IPrps {
  children: React.ReactNode;
}

export function Layout({children}: IPrps) {
  return (
    <div className="flex w-full px-5">
      <div className="fixed flex h-screen flex-col border-r border-border pr-5 md:flex-row">
        <Navigation />
      </div>
      <div className="ml-0 w-full sm:ml-[207px]">{children}</div>
    </div>
  );
}
