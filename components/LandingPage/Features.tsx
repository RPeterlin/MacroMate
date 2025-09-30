import Image from "next/image";
import { FeatureBadge } from "./FeatureBadge";

export default function Features() {
  return (
    <section id="features" className="min-h-screen relative">
      {/* Background image */}
      <Image
        src="/images/features3.jpg"
        alt="Features background with an image of some texture"
        fill // covers the parent
        className="object-cover object-center"
        priority
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[var(--color-background)] via-[rgba(0,0,0,0)] to-[var(--color-background)]" />

      {/* Content */}
      <div className="relative min-h-screen max-w-300 mx-auto flex flex-col justify-center items-center mt-24 z-20">
        <h2 className="bold text-[56px] pb-8 text-center">
          Your Ultimate Nutrition Toolkit
        </h2>
        {/* Whole 2x2 container */}
        <div className="relative grid grid-cols-12 max-w-250 w-full">
          {/* Line dividers */}
          <div className="absolute top-20 bottom-20 left-1/2 w-px bg-divider z-10"></div>
          <div className="absolute left-0 right-0 top-1/2 h-px bg-divider z-10"></div>

          {/* First column */}
          <div className="col-start-1 col-end-6">
            <FeatureBadge
              heading="Build Your Own Meal Library"
              svg={{ filename: "library", alt: "Meal library" }}
            >
              Save your favorite meals once and track them effortlessly later.
              Add meals manually or scan barcodes to pull accurate nutrition
              data. Your personalized library grows over time, making logging
              quick and easy.
            </FeatureBadge>

            <FeatureBadge
              heading="Set Your Personalized Goals"
              svg={{ filename: "goals", alt: "Set your goals" }}
            >
              Define daily nutrition targets based on weight loss, muscle gain,
              or maintenance. Set calorie and macronutrient goals with real-time
              tracking and progress insights. Personalized recommendations help
              fine-tune your intake for better results.
            </FeatureBadge>
          </div>

          {/* Second column */}
          <div className="col-start-8 col-end-13">
            <FeatureBadge
              heading="Track Your Meals Effortlessly"
              svg={{ filename: "meals", alt: "Track your meals" }}
            >
              Select meals from your saved library and log them instantly. Use
              the barcode scanner to add new foods with precise nutritional
              values. Portion adjustments ensure accurate tracking without extra
              effort.
            </FeatureBadge>

            <FeatureBadge
              heading="Plan Your Meals in Advance"
              svg={{ filename: "schedule", alt: "Meal planning" }}
            >
              Schedule meals ahead of time to stay organized and maintain
              consistency. Smart suggestions help create balanced meal plans,
              while grocery planning becomes easier with pre-saved meals.
            </FeatureBadge>
          </div>
        </div>
      </div>
    </section>
  );
}
