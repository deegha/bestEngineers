import Link from "next/link";
import {useRouter} from "next/router";
import {
  CheckSquare,
  DollarSign,
  FileText,
  Home,
  Icon,
  User,
  UserMinus,
  Paperclip,
  Users,
} from "react-feather";

const navItems = [
  {
    icon: Home,
    url: "/",
    name: "Home",
  },
  {
    icon: Users,
    url: "/details",
    name: "Details",
  },
];

export const Navigation = () => {
  const router = useRouter();

  return (
    <div className="flex min-w-[163px] flex-col gap-2">
      {navItems.map((item) => {
        const IconComponent = item.icon || null;
        const isSelected =
          router.pathname === item.url || router.pathname.startsWith(item.url + "/");
        return (
          <Link
            href={item.url}
            key={item.url}
            className={` ${
              isSelected ? "bg-primary text-white" : "text-textSecondary"
            } hover:text-primary-light flex items-center gap-2 rounded-sm p-2 text-xs font-semibold uppercase`}
          >
            {IconComponent && <IconComponent size={15} />}
            <p>{item.name}</p>
          </Link>
        );
      })}
    </div>
  );
};
