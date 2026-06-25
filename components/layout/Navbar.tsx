import Container from "./Container";
import { NAVIGATION } from "@/constants/navigation";

export default function Navbar() {
  return (
    <header className="border-b">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <h2 className="font-semibold">Logo</h2>

          <nav className="flex gap-6">
            {NAVIGATION.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
}
