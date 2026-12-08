const paths = {
  arrow: "M7 17 17 7M7 7h10v10",
  down: "M12 5v14m-6-6 6 6 6-6",
  moon: "M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z",
  sun: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  search: "M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm5-1 4 4",
  copy: "M8 8h12v12H8zM4 16V4h12",
  chevron: "m9 18 6-6-6-6",
  code: "m9 6-6 6 6 6m6-12 6 6-6 6",
  chip: "M7 7h10v10H7zM9 3v4m6-4v4M9 17v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4",
  book: "M3 4h8v16H3zM13 4h8v16h-8z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  check: "m5 12 4 4L19 6",
};
export default function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={paths[name] ?? paths.arrow} />
    </svg>
  );
}
