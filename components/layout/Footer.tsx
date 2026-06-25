import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t py-10">
      <Container>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </Container>
    </footer>
  );
}
