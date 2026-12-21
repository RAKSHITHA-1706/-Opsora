import logo from "../../assets/opsora-logo.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "w-40" }: LogoProps) => {
  return (
    <img
      src={logo}
      alt="Opsora"
      className={`h-auto object-contain ${className}`}
    />
  );
};

export default Logo;