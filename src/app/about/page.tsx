import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">About Us</h1>
      <Image
        src="/images/app.jpg"
        alt="Our Team"
        width={800}
        height={400}
        className="mb-6 rounded-lg shadow-md"
      />
      <p className="text-lg">
        We are a passionate team dedicated to delivering quality products and
        services. Our mission is to provide value to our customers and make
        their lives easier.
      </p>
    </div>
  );
}
