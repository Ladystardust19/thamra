import Link from "next/link";

export default function BlogConsultation() {
  return (
    <p className="mx-auto my-8 max-w-[42rem] text-base italic leading-[1.85] text-read">
      გაინტერესებს, რომელი ფორმულა შეეფერება შენს მდგომარეობას?{" "}
      <Link href="https://www.facebook.com/profile.php?id=61591199567325" className="text-oxblood underline decoration-gold underline-offset-4">
        მოგვწერე პირად შეტყობინებაში
      </Link>{" "}
      და სიამოვნებით გაგიწევთ ინდივიდუალურ კონსულტაციას.
    </p>
  );
}
