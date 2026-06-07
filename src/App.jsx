// import { AnimatePresence, motion } from "motion/react";
// import { useState } from "react";
// import * as Dialog from "@radix-ui/react-dialog";
// import image1 from "./assets/serene-mountains.webp";
// import image2 from "./assets/ocean-waves.webp";
// import image3 from "./assets/lush-forest.webp";
// import image4 from "./assets/desert-dunes.webp";
// import image5 from "./assets/starry-night.webp";
// import image6 from "./assets/misty-valleys.webp";

// const GRID_ITEMS = [
//   {
//     id: "card-1",
//     src: image1,
//   },
//   {
//     id: "card-2",
//     src: image2,
//   },
//   {
//     id: "card-3",
//     src: image3,
//   },
//   {
//     id: "card-4",
//     src: image4,
//   },
//   {
//     id: "card-5",
//     src: image5,
//   },
//   {
//     id: "card-6",
//     src: image6,
//   },
// ];

// export default function App() {
//   const [activeItem, setActiveItem] = useState(null);

//   return (
//     <section className="relative flex grow min-h-screen w-full flex-col items-center justify-center bg-[#fcfbfc]">
//       {/* Grid */}
//       <div className="grid w-[calc(100%_-_40px)] sm:w-[500px] sm:grid-cols-3 grid-cols-2 gap-3">
//         {GRID_ITEMS.map((item) => (
//           <motion.button
//             key={item.id}
//             layoutId={`card-${item.id}`}
//             onClick={() => setActiveItem(item)}
//             className="rounded-xl overflow-hidden cursor-pointer flex items-center justify-center bg-white"
//           >
//             <motion.img
//               layoutId={`image-${item.id}`}
//               src={item.src}
//               alt={item.id}
//               className="h-48 w-full object-cover"
//             />
//           </motion.button>
//         ))}
//       </div>

//       {/* Modal */}
//       <Dialog.Root
//         open={Boolean(activeItem)}
//         onOpenChange={(open) => {
//           if (!open) {
//             setActiveItem(null);
//           }
//         }}
//       >
//         <AnimatePresence>
//           <Dialog.Portal>
//             {activeItem ? (
//               <>
//                 <Dialog.Overlay className="fixed inset-0 z-10 bg-black/50 backdrop-blur-xs data-[state=open]:animate-fade-in"></Dialog.Overlay>
//                 <Dialog.Content asChild>
//                   <motion.div
//                     className="fixed inset-0 flex items-center justify-center p-4 sm:p-8 z-20"
//                     onClick={() => setActiveItem(null)}
//                   >
//                     <motion.div
//                       layoutId={`card-${activeItem.id}`}
//                       className="overflow-hidden rounded-3xl max-h-[90vh] max-w-[90vw]"
//                     >
//                       <Dialog.Title className="sr-only">Title</Dialog.Title>
//                       <Dialog.Description className="sr-only">
//                         Description
//                       </Dialog.Description>
//                       <motion.img
//                         layoutId={`image-${activeItem.id}`}
//                         src={activeItem.src}
//                         alt={activeItem.id}
//                         className="w-full h-full object-cover"
//                       />
//                     </motion.div>
//                   </motion.div>
//                 </Dialog.Content>
//               </>
//             ) : null}
//           </Dialog.Portal>
//         </AnimatePresence>
//       </Dialog.Root>
//     </section>
//   );
// }

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "motion/react";

const GALLERY_ITEMS = [
  {
    id: "1",
    title: "Serene Mountains",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    description:
      "Explore the vast and beautiful mountain ranges, offering a peaceful escape from the hustle and bustle of city life. The towering peaks and crisp air provide a perfect environment for reflection.",
  },
  {
    id: "2",
    title: "Ocean Waves",
    image:
      "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=800&auto=format&fit=crop",
    description:
      "Feel the rhythm of the ocean as the waves crash against the shore, bringing a sense of calm and wonder. The endless blue horizon reminds us of the sheer scale of the natural world.",
  },
  {
    id: "3",
    title: "Lush Forest",
    image:
      "https://images.unsplash.com/photo-1725598944195-99151cc8932e?q=80&w=800&auto=format&fit=crop",
    description:
      "Wander through the dense, vibrant green forests, home to diverse wildlife and ancient trees. The canopy filters the sunlight, creating a magical atmosphere on the forest floor.",
  },
  {
    id: "4",
    title: "Desert Dunes",
    image:
      "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=800&auto=format&fit=crop",
    description:
      "Witness the sweeping curves and golden sands of the desert dunes. The shifting landscape creates ever-changing patterns that capture the stark beauty of arid environments.",
  },
  {
    id: "5",
    title: "Starry Night",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    description:
      "Gaze up at the clear night sky, illuminated by countless stars. Away from city lights, the Milky Way paints a breathtaking picture across the heavens.",
  },
  {
    id: "6",
    title: "Misty Valleys",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop",
    description:
      "Look down upon valleys blanketed in early morning mist. The interplay of fog and light creates a moody, ethereal landscape that shifts as the day begins.",
  },
];

export default function App() {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <div className="min-h-screen bg-zinc-100 p-8 md:p-12 font-sans text-zinc-900">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            Motion Layout Gallery
          </h1>
          <p className="text-zinc-500">
            Click on any image to see the shared layout animation.
          </p>
        </header>

        {/* The Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item) => (
            <motion.button
              key={item.id}
              // LayoutId links the card container
              layoutId={`card-${item.id}`}
              onClick={() => setActiveItem(item)}
              className="bg-white rounded-3xl cursor-pointer overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <motion.img
                // LayoutId links the image element specifically
                layoutId={`image-${item.id}`}
                src={item.image}
                alt={item.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <motion.h2
                  // LayoutId links the typography
                  layoutId={`title-${item.id}`}
                  className="font-bold text-xl text-zinc-800"
                >
                  {item.title}
                </motion.h2>
                <p className="text-zinc-400 mt-2 text-sm line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* The Radix Modal */}
        <Dialog.Root
          open={Boolean(activeItem)}
          onOpenChange={(open) => {
            if (!open) setActiveItem(null);
          }}
        >
          <AnimatePresence>
            {activeItem && (
              <Dialog.Portal forceMount>
                {/* Background Overlay */}
                <Dialog.Overlay asChild forceMount>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-zinc-900/40 cursor-pointer backdrop-blur-sm z-40"
                  />
                </Dialog.Overlay>

                {/* Modal Content */}
                <Dialog.Content asChild forceMount>
                  <div className="fixed top-1/2 left-1/2 -translate-x-1/2 w-[90vw] max-w-3xl -translate-y-1/2 z-50">
                    {/* The actively animated modal card */}
                    <motion.div
                      layoutId={`card-${activeItem.id}`}
                      className="bg-white rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
                    >
                      {/* Close Button (Fades in) */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute top-4 right-4 z-10"
                      >
                        <Dialog.Close asChild>
                          <button
                            aria-label="Close"
                            className="size-8 flex cursor-pointer items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors backdrop-blur-md"
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 15 15"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden
                            >
                              <path
                                d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
                                fill="currentColor"
                                fillRule="evenodd"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </button>
                        </Dialog.Close>
                      </motion.div>

                      {/* Modal Image */}
                      <motion.img
                        layoutId={`image-${activeItem.id}`}
                        src={activeItem.image}
                        alt={activeItem.title}
                        className="w-full md:w-1/2 h-64 md:h-[400px] object-cover"
                      />

                      {/* Modal Text Content */}
                      <div className="p-8 md:p-10 flex flex-col justify-center w-full md:w-1/2">
                        <Dialog.Title asChild>
                          <motion.h2
                            layoutId={`title-${activeItem.id}`}
                            className="text-3xl font-extrabold text-zinc-900 mb-6"
                          >
                            {activeItem.title}
                          </motion.h2>
                        </Dialog.Title>

                        <Dialog.Description asChild>
                          {/* We fade the description in to prevent awkward text reflowing during the stretch animation */}
                          <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ delay: 0.1, duration: 0.3 }}
                            className="text-zinc-600 leading-relaxed text-lg"
                          >
                            {activeItem.description}
                          </motion.p>
                        </Dialog.Description>
                      </div>
                    </motion.div>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
      </div>
    </div>
  );
}
