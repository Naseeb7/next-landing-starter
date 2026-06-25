import Container from "./Container";

export default function Navbar() {
  return (
    <header className="border-b">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <h2 className="font-semibold">Logo</h2>

          <nav className="flex gap-6">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
