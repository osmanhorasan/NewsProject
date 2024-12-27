import { parseISO, format } from "date-fns";
import { cx } from "@/utils/all";

export const DateTime = ({ date, className, locale }) => {
  return (
    <time className={cx(className && className)} dateTime={date}>
      {format(date, "MMMM dd, yyyy", { locale: locale })}
    </time>
  );
};
