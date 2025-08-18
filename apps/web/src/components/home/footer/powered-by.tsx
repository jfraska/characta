import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Separator } from "@repo/ui/components/ui/separator";

export function PoweredBy() {
  return (
    <>
      <Separator className={"footer-border"} />
      <div
        className={
          "flex flex-col justify-center items-center gap-2 text-muted-foreground text-sm leading-[14px] py-[24px]"
        }
      >
        <div
          className={
            "flex justify-center items-center gap-2 flex-wrap md:flex-nowrap"
          }
        >
          <Link
            className={"text-sm leading-[14px]"}
            href={"https://paddle.com"}
            target={"_blank"}
          >
            <span className={"flex items-center gap-1"}>
              Explore Characta
              <ArrowUpRight className={"h-4 w-4"} />
            </span>
          </Link>
          <Link
            className={"text-sm leading-[14px]"}
            href={"https://www.paddle.com/legal/terms"}
            target={"_blank"}
          >
            <span className={"flex items-center gap-1"}>
              Terms of use
              <ArrowUpRight className={"h-4 w-4"} />
            </span>
          </Link>
          <Link
            className={"text-sm leading-[14px]"}
            href={"https://www.paddle.com/legal/privacy"}
            target={"_blank"}
          >
            <span className={"flex items-center gap-1"}>
              Privacy
              <ArrowUpRight className={"h-4 w-4"} />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
