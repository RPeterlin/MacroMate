import Image from "next/image";
import Button from "../Button";
import { goToLogin } from "../../lib/actions/navigationActions";

export default function Hero() {
  return (
    <section className="min-h-screen relative">
      {/* Background image */}
      <Image
        src="/images/hero2.jpg"
        alt="Hero Background with an image of fruits."
        fill // covers the parent
        className="object-cover object-center"
        priority
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0)] to-[theme(colors.background)] z-10" />

      {/* Content */}
      <div className="relative min-h-screen max-w-300 mx-auto grid grid-cols-12 gap-x-4 z-20">
        <div className="col-span-6 flex flex-col justify-center mt-24">
          <h1 className="text-7xl font-bold mb-16">Master your Nutrition</h1>
          <p className="text-xl mb-8">
            Effortlessly track your daily intake, set personalized nutrition
            goals, and stay on top of your health.
          </p>
          <p className="text-xl mb-16">
            With smart meal logging and intuitive insights, making healthier
            choices has never been easier.
          </p>
          <Button clickHandler={goToLogin} variant="hollow">
            Start your Journey
          </Button>
        </div>
      </div>
    </section>
  );
}
