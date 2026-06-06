import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

const items = [
  {
    id: "card-1",
    title: "Card 1",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
  {
    id: "card-2",
    title: "Card 2",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
  {
    id: "card-3",
    title: "Card 3",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
  {
    id: "card-4",
    title: "Card 4",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
  {
    id: "card-5",
    title: "Card 5",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
  {
    id: "card-6",
    title: "Card 6",
    subtitle: "This is the subtitle",
    body: "Some words about this card. This is the subtitle text or sometimes also called subheading.",
  },
];

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const activeItem = items.find((item) => item.id === selectedId);

  return (
    <section className="relative flex h-screen w-full items-center justify-center bg-[#fcfbfc]">
      <Dialog.Root
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
          }
        }}
      >
        <div className="grid max-w-[500px] grid-cols-3 gap-4 rounded-xl">
          {items.map((item) => (
            <Dialog.Trigger key={item.id} asChild>
              <motion.button
                layoutId={item.id}
                onClick={() => setSelectedId(item.id)}
                className="h-40 w-full rounded-xl border border-gray-200 bg-white"
              >
                <motion.h2>{item.title}</motion.h2>
                <motion.h5>{item.subtitle}</motion.h5>
              </motion.button>
            </Dialog.Trigger>
          ))}

          <AnimatePresence>
            <Dialog.Portal>
              {activeItem ? (
                <>
                  <Dialog.Overlay className="fixed inset-0 z-10 bg-black/50 backdrop-blur-xs data-[state=open]:animate-fade-in"></Dialog.Overlay>
                  <Dialog.Content asChild>
                    <motion.div
                      className="fixed inset-0 z-20 flex h-full w-full items-center justify-center"
                      onClick={() => setSelectedId(null)}
                    >
                      <motion.div
                        layoutId={selectedId}
                        onClick={() => setSelectedId(null)}
                        className="h-[600px] max-h-[80vh] w-[450px] max-w-[80vw] overflow-hidden rounded-3xl bg-white"
                      >
                        <Dialog.Title className="sr-only">Title</Dialog.Title>
                        <Dialog.Description className="sr-only">
                          Description
                        </Dialog.Description>
                        <motion.h5>{activeItem.subtitle}</motion.h5>
                        <motion.h2>{activeItem.title}</motion.h2>
                        <motion.button onClick={() => setSelectedId(null)}>
                          Close
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  </Dialog.Content>
                </>
              ) : null}
            </Dialog.Portal>
          </AnimatePresence>
        </div>
      </Dialog.Root>
    </section>
  );
}
