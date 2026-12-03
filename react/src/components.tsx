import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon.js";
export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  label: string;
  variant?: "primary" | "secondary" | "tertiary";
  state?: "default" | "disabled";
  size?: "large" | "small";
};
export function Button({
  label,
  variant = "primary",
  state = "default",
  size = "large",
  disabled,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={rest.type ?? "button"}
      disabled={disabled || state === "disabled"}
      className={`mini-button ${variant} ${size} ${className}`}
    >
      {label}
    </button>
  );
}
export function StatusBar({ time = "9:41" }: { time?: string }) {
  return (
    <div className="mini-status" aria-label={`時刻 ${time}`}>
      {time}
    </div>
  );
}
export function Header({
  title,
  leading = "close",
  leadingIcon,
  onLeadingClick,
}: {
  title: string;
  leading?: "close" | "back";
  leadingIcon?: ReactNode;
  onLeadingClick?: () => void;
}) {
  return (
    <header className="mini-header">
      <button
        type="button"
        aria-label={leading === "close" ? "閉じる" : "戻る"}
        onClick={onLeadingClick}
      >
        {leadingIcon ?? <Icon name={leading} />}
      </button>
      <h2>{title}</h2>
      <span className="mini-header-spacer" />
    </header>
  );
}
export type TabItem = { id: string; label: string; icon: ReactNode };
export const defaultTabs: TabItem[] = [
  ["home", "ホーム"],
  ["heart", "いいね！"],
  ["camera", "出品"],
  ["work", "はたらく"],
  ["wallet", "おさいふ"],
].map(([id, label]) => ({ id, label, icon: <Icon name={id as IconName} /> }));
export function TabBar({
  items = defaultTabs,
  selectedId = "home",
  onSelect,
}: {
  items?: TabItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}) {
  return (
    <nav className="mini-tabs" aria-label="メインナビゲーション">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={selectedId === item.id ? "page" : undefined}
          onClick={() => onSelect?.(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
export function ListRow({
  label,
  value,
  showChevron = true,
  chevron,
  onClick,
}: {
  label: string;
  value: string;
  showChevron?: boolean;
  chevron?: ReactNode;
  onClick?: () => void;
}) {
  const content = (
    <>
      <strong>{label}</strong>
      <span className="mini-trailing">
        {value}
        {showChevron && (chevron ?? <Icon name="chevron" />)}
      </span>
    </>
  );
  return onClick ? (
    <button className="mini-row" type="button" onClick={onClick}>
      {content}
    </button>
  ) : (
    <div className="mini-row">{content}</div>
  );
}
export function SummaryRow({
  label,
  value,
  emphasis = "default",
}: {
  label: string;
  value: string;
  emphasis?: "default" | "total";
}) {
  return (
    <div className={`mini-summary ${emphasis}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
export function CouponEntry({
  label,
  value,
  icon,
  arrow,
  onClick,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
  arrow?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button className="mini-entry" type="button" onClick={onClick}>
      <span>
        {icon ?? <Icon name="coupon" />}
        {label}
      </span>
      <span className="mini-primary">
        {value}
        {arrow ?? <Icon name="arrow" />}
      </span>
    </button>
  );
}
export function CouponCard({
  amount,
  title,
  condition,
  expiry,
  state = "available",
  icon,
  useButton,
  onUse,
}: {
  amount: string;
  title: string;
  condition: string;
  expiry: string;
  state?: "available" | "unavailable";
  icon?: ReactNode;
  useButton?: ReactNode;
  onUse?: () => void;
}) {
  return (
    <article className={`mini-coupon ${state}`}>
      <div className="mini-coupon-amount">
        {icon ?? <Icon name="coupon" />}
        {amount}
      </div>
      <strong>{title}</strong>
      <div className="mini-coupon-footer">
        <div>
          <div>{condition}</div>
          <div>{expiry}</div>
        </div>
        <div inert={state === "unavailable" ? true : undefined}>
          {useButton ?? (
            <Button
              label={state === "available" ? "使う" : "使えません"}
              variant="secondary"
              size="small"
              state={state === "available" ? "default" : "disabled"}
              onClick={onUse}
            />
          )}
        </div>
      </div>
    </article>
  );
}
export function Banner({
  title,
  body,
  type = "info",
}: {
  title: string;
  body: string;
  type?: "warning" | "info";
}) {
  return (
    <aside className={`mini-banner ${type}`}>
      <strong>{title}</strong>
      <p>{body}</p>
    </aside>
  );
}
export function Thumbnail({
  src,
  alt = "",
  size = 56,
}: {
  src?: string;
  alt?: string;
  size?: number;
}) {
  return src ? (
    <img
      className="mini-thumbnail"
      width={size}
      height={size}
      src={src}
      alt={alt}
    />
  ) : (
    <div
      className="mini-thumbnail"
      style={{ width: size, height: size }}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
    />
  );
}
export function Avatar({
  src,
  alt = "",
  size = 40,
}: {
  src?: string;
  alt?: string;
  size?: number;
}) {
  return (
    <span className="mini-avatar">
      <Thumbnail src={src} alt={alt} size={size} />
    </span>
  );
}
