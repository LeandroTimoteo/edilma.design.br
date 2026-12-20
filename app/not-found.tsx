import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1>Página não encontrada</h1>
      <p>A página solicitada não existe.</p>
      <Link href="/">Voltar para a loja</Link>
    </main>
  );
}
