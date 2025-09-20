import Image from "next/image";

export default function Page() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Welcome to My Brand</h1>
      <Image
        src="/images/dress.jpg"
        alt="Hero"
        width={1200}
        height={500}
        className="mb-6 rounded-lg shadow-md"
      />
      <p className="text-lg">
        This is the official website of our brand. Explore our About page to
        know more and visit Contact to get in touch with us.
      </p>
    </div>
  );
}
