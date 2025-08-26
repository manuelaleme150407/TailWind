export default function Header() {
  return (
    <header className="w-full bg-white/20 backdrop-blur-md shadow-md py-4 px-6 flex justify-between items-center rounded-b-2xl">
      <h1 className="text-xl md:text-2xl font-bold text-white drop-shadow-md">
        Manu Advices
      </h1>

      <nav className="hidden md:flex space-x-6 text-purple-500 font-medium">
        <a href="#" className="hover:text-gray-200 transition">Início</a>
        <a href="#" className="hover:text-gray-200 transition">Sobre</a>
        <a href="#" className="hover:text-gray-200 transition">Contato</a>
      </nav>
    </header>
  );
}
