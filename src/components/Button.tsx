import Link from "next/link";
import styles from "./Button.module.css";

type Common = {
  children: React.ReactNode;
  ghost?: boolean;
  full?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

type ButtonProps = Common & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  "aria-label"?: string;
};

type LinkProps = Common & {
  href: string;
  onClick?: () => void;
};

const classesFor = ({ ghost, full, className }: Common) =>
  [styles.btn, ghost ? styles.ghost : styles.primary, full && styles.full, className]
    .filter(Boolean)
    .join(" ");

export function Button(props: ButtonProps | LinkProps) {
  const { children, style } = props;

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        className={classesFor(props)}
        style={style}
        onClick={props.onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classesFor(props)}
      style={style}
      onClick={props.onClick}
      aria-label={props["aria-label"]}
    >
      {children}
    </button>
  );
}
