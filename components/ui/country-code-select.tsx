import { countryCodes } from "@/lib/dummy-data";

type CountryCodeSelectProps = React.ComponentProps<"select">;

// Sits on the left inside a phone field wrapper. Accepts register("countryCode") props.
export default function CountryCodeSelect({ className = "", ...props }: CountryCodeSelectProps) {
  return (
    <select
      aria-label="Country code"
      defaultValue="+91"
      {...props}
      className={`cursor-pointer bg-sand py-3.5 pr-2 pl-3 font-bold text-muted outline-none ${className}`}
    >
      {countryCodes.map((c) => (
        <option key={c.code} value={c.code}>
          {c.country} {c.code}
        </option>
      ))}
    </select>
  );
}
