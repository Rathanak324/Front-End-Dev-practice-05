/* Your data here */
import catImage from "./assets/Cat.jpg";
import dogImage from "./assets/dog.jpg";
import chameleonImage from "./assets/chameleon.jpg";
import giraffeImage from "./assets/giraffe.avif";
import horseImage from "./assets/Horse.jpg";
import owlImage from "./assets/Owl.jpg";
import parrotImage from "./assets/parrot.jpg";
import slothImage from "./assets/sloth.jpg";

export const AVAILABLE_ANIMALS = [
  {
    id: "ANIMAL_1",
    name: "Cat",
    image: {
      src: catImage,
      alt: "A cute cat",
    },
    description: "A small, furry animal that is often kept as a pet.",
  },
  {
    id: "ANIMAL_2",
    name: "Dog",
    image: {
      src: dogImage,
      alt: "A cute dog",
    },
    description: "A loyal and friendly animal that is often kept as a pet.",
  },
  {
    id: "ANIMAL_3",
    name: "Chameleon",
    image: {
      src: chameleonImage,
      alt: "A colorful chameleon",
    },
    description: "A unique reptile known for its ability to change colors and blend into its surroundings.",
  },
  {
    id: "ANIMAL_4",
    name: "Giraffe",
    image: {
      src: giraffeImage,
      alt: "A tall giraffe",
    },
    description: "A tall mammal with a long neck, known for its distinctive spotted coat and long legs.",
  },
  {
    id: "ANIMAL_5",
    name: "Horse",
    image: {
      src: horseImage,
      alt: "A beautiful horse",
    },
    description: "A strong and graceful animal that has been domesticated for thousands of years, often used for riding and work.",
  },
  {
    id: "ANIMAL_6",
    name: "Owl",
    image: {
      src: owlImage,
      alt: "A wise owl",
    },
    description: "A nocturnal bird of prey known for its distinctive hooting sound and ability to rotate its head up to 270 degrees.",
  },
  {
    id: "ANIMAL_7",
    name: "Parrot",
    image: {
      src: parrotImage,
      alt: "A colorful parrot",
    },
    description: "A vibrant and intelligent bird known for its ability to mimic human speech and its colorful plumage.",
  },
  {
    id: "ANIMAL_8",
    name: "Sloth",
    image: {
      src: slothImage,
      alt: "A cute sloth",
    },
    description: "A slow-moving mammal that spends most of its time hanging upside down in trees, known for its relaxed lifestyle and long claws.",
  },
];