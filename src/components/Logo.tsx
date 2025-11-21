const Logo = ({ className = "w-8 h-8" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25 50C25 36.193 36.193 25 50 25C63.807 25 75 36.193 75 50C75 56.903 71.839 63.097 66.839 67.097C61.839 71.097 55.903 72.5 50 72.5C44.097 72.5 38.161 71.097 33.161 67.097C28.161 63.097 25 56.903 25 50Z"
        className="fill-primary"
      />
      <path
        d="M75 50C75 63.807 63.807 75 50 75C36.193 75 25 63.807 25 50C25 43.097 28.161 36.903 33.161 32.903C38.161 28.903 44.097 27.5 50 27.5C55.903 27.5 61.839 28.903 66.839 32.903C71.839 36.903 75 43.097 75 50Z"
        className="fill-secondary"
      />
      <circle cx="35" cy="50" r="8" className="fill-background" />
      <circle cx="65" cy="50" r="8" className="fill-background" />
    </svg>
  );
};

export default Logo;
