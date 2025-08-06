import Image from "next/image";
export default function MyImage() {
  return (
    <Image
      src="https://colorlib.com/wp/wp-content/uploads/sites/2/free-directory-website-template.jpg"
      alt="My Photo"
      width={300}
      height={300}
    />
  );
}
