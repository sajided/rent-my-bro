import Hero from './components/Hero';
import SpecSheet from './components/SpecSheet';
import BookingForm from './components/BookingForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Hero />
      <SpecSheet />
      <BookingForm />
      
      <footer className="py-8 text-center text-neutral-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Rent-A-Bro Inc. Not a real service. Maybe.</p>
      </footer>
    </main>
  );
}
